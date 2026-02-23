
const fs = require('fs');
const path = require('path');

const POSTS_COUNT = 60;
const AUTHORS = [
    { id: 'u-1', fullName: 'Somchai Ruangdet', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user-1' },
    { id: 'u-2', fullName: 'Somsak Jaien', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user-2' },
    { id: 'u-3', fullName: 'Alice Johnson', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user-3' },
    { id: 'u-4', fullName: 'Bob Smith', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user-4' },
    { id: 'u-5', fullName: 'Charlie Brown', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user-5' },
    { id: 'u-6', fullName: 'David Wilson', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user-6' },
    { id: 'u-7', fullName: 'Eve Adams', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user-7' },
];

const LOCATIONS = [
    { type: 'personal', name: 'Personal Board' },
    { type: 'group', id: 'g-1', name: 'Durian Farming - Chumphon' },
    { type: 'group', id: 'g-2', name: 'Mango Export - Rayong' },
    { type: 'group', id: 'g-3', name: 'Organic Rice - Surin' },
];

const REASONS = [
    'Scam or fraud',
    'Misleading or False information',
    'Content is not relevant',
    'Adult or violent content',
    'Selling or promoting restricted items',
    'Spam',
    'Other'
];

const STATUSES = ['Pending', 'Approved', 'Rejected']; // Report statuses
const POST_STATUSES = ['active', 'hidden'];

function randomDate(start, end) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
}

function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

const posts = [];
const reports = [];

for (let i = 1; i <= POSTS_COUNT; i++) {
    const isReported = Math.random() > 0.7; // 30% chance of being reported
    const postStatus = randomItem(POST_STATUSES);
    
    const post = {
        id: `p-${i}`,
        content: `This is post number ${i}. Just sharing some thoughts about sustainable agriculture and green passports via blockchain. #${i}`,
        author: randomItem(AUTHORS),
        location: randomItem(LOCATIONS),
        status: postStatus,
        createdAt: randomDate(new Date(2025, 0, 1), new Date()),
        updatedAt: new Date().toISOString(),
        commentCount: 0,
        likeCount: Math.floor(Math.random() * 500),
        shareCount: Math.floor(Math.random() * 50),
        reportCount: 0,
        comments: [],
        activityLogs: []
    };

    // Add comments
    const commentCount = Math.floor(Math.random() * 8);
    for (let j = 1; j <= commentCount; j++) {
        const comment = {
            id: `p-${i}-c-${j}`,
            author: randomItem(AUTHORS),
            content: `Comment ${j} on post ${i}. Very interesting!`,
            createdAt: randomDate(new Date(post.createdAt), new Date()),
            likeCount: Math.floor(Math.random() * 20),
            reportCount: 0,
            replies: []
        };

        // Add replies
        const replyCount = Math.floor(Math.random() * 3);
        for (let k = 1; k <= replyCount; k++) {
             const reply = {
                id: `p-${i}-c-${j}-r-${k}`,
                author: randomItem(AUTHORS),
                content: `Reply ${k} to comment ${j}. I agree!`,
                createdAt: randomDate(new Date(comment.createdAt), new Date()),
                likeCount: Math.floor(Math.random() * 10),
                reportCount: 0,
            };
            
            // Randomly report reply
            if (Math.random() > 0.9) {
                reply.reportCount++;
                reports.push({
                    id: `REP-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
                    targetId: reply.id,
                    targetType: 'Reply',
                    targetContent: reply.content,
                    targetAuthor: reply.author,
                    reason: randomItem(REASONS),
                    status: randomItem(STATUSES),
                    submittedBy: randomItem(AUTHORS),
                    createdAt: randomDate(new Date(reply.createdAt), new Date()),
                    postId: post.id
                });
            }
            comment.replies.push(reply);
        }

        // Randomly report comment
        if (Math.random() > 0.85) {
             comment.reportCount++;
             reports.push({
                id: `REP-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
                targetId: comment.id,
                targetType: 'Comment',
                targetContent: comment.content,
                targetAuthor: comment.author,
                reason: randomItem(REASONS),
                status: randomItem(STATUSES),
                submittedBy: randomItem(AUTHORS),
                createdAt: randomDate(new Date(comment.createdAt), new Date()),
                postId: post.id
            });
        }

        post.comments.push(comment);
    }
    
    post.commentCount = post.comments.reduce((acc, c) => acc + 1 + c.replies.length, 0);

    // Report Post
    if (isReported) {
        post.reportCount++;
        reports.push({
            id: `REP-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
            targetId: post.id,
            targetType: 'Post',
            targetContent: post.content,
            targetAuthor: post.author,
            reason: randomItem(REASONS),
            status: randomItem(STATUSES),
            submittedBy: randomItem(AUTHORS),
            createdAt: randomDate(new Date(post.createdAt), new Date()),
            postId: post.id
        });
    }

    posts.push(post);
}

// Write files
const postDir = path.resolve(__dirname, '../app/(dashboard)/post/_lib');
const reportDir = path.resolve(__dirname, '../app/(dashboard)/report/_lib');

// Ensure directories exist
if (!fs.existsSync(postDir)) {
    console.error('Post dir not found ' + postDir);
}
if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
}

fs.writeFileSync(path.join(postDir, 'posts.json'), JSON.stringify(posts, null, 2));
fs.writeFileSync(path.join(reportDir, 'reports.json'), JSON.stringify(reports, null, 2));

console.log(`Generated ${posts.length} posts and ${reports.length} reports.`);
