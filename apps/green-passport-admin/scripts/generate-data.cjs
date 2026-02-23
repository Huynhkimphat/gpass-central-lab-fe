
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

const REPORT_STATUSES = ['Pending', 'Approved', 'Rejected'];
const POST_STATUSES = ['active', 'hidden'];

function randomDate(start, end) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
}

function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

const posts = [];
const reports = [];

// Ensure report structure matches
function createReport(targetId, targetType, targetAuthor, postId) {
    return {
        id: `REP-${Math.floor(1000000000 + Math.random() * 9000000000)}`, // Example: REP010126000012-like
        time: randomDate(new Date(2026, 0, 1), new Date()),
        submittedBy: randomItem(AUTHORS),
        type: targetType,
        reason: randomItem(REASONS),
        status: randomItem(REPORT_STATUSES),
        postId: postId,
        targetId: targetId,
        reportAuthor: targetAuthor, // Author of the reported content
    };
}

for (let i = 1; i <= POSTS_COUNT; i++) {
    const isReported = Math.random() > 0.7;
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
            
            if (Math.random() > 0.9) {
                reply.reportCount++;
                reports.push(createReport(reply.id, 'Reply', reply.author, post.id));
            }
            comment.replies.push(reply);
        }

        if (Math.random() > 0.85) {
             comment.reportCount++;
             reports.push(createReport(comment.id, 'Comment', comment.author, post.id));
        }

        post.comments.push(comment);
    }
    
    post.commentCount = post.comments.reduce((acc, c) => acc + 1 + c.replies.length, 0);

    if (isReported) {
        post.reportCount++;
        reports.push(createReport(post.id, 'Post', post.author, post.id));
    }

    posts.push(post);
}

// Ensure dir structure
const postLibDir = path.resolve(__dirname, '../app/(dashboard)/post/_lib');
const reportLibDir = path.resolve(__dirname, '../app/(dashboard)/report/_lib');

if (!fs.existsSync(reportLibDir)) {
    fs.mkdirSync(reportLibDir, { recursive: true });
}

fs.writeFileSync(path.join(postLibDir, 'posts.json'), JSON.stringify(posts, null, 2));
fs.writeFileSync(path.join(reportLibDir, 'reports.json'), JSON.stringify(reports, null, 2));

console.log(`Generated ${posts.length} posts and ${reports.length} reports.`);
