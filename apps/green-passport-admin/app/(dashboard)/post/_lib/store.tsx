'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { PostData, PostAuthor, PostStatus, CommentData, ReplyData, ActivityLog } from './type';
import { INITIAL_MOCK_POSTS, MOCK_USERS } from './mock-data';

// Storage keys
const POSTS_STORAGE_KEY = 'gp_admin_posts_v8';
const USERS_STORAGE_KEY = 'gp_admin_post_users_v1';
const LIKES_STORAGE_KEY = 'gp_admin_likes_v1';

// Track what the current user has liked
interface UserLikes {
	posts: Set<string>;
	comments: Set<string>;
	replies: Set<string>;
}

interface PostStoreContextType {
	posts: PostData[];
	users: PostAuthor[];
	addPost: (post: Omit<PostData, 'id' | 'createdAt' | 'updatedAt' | 'commentCount' | 'likeCount' | 'shareCount' | 'reportCount'>) => void;
	updatePost: (id: string, updates: Partial<PostData>) => void;
	deletePost: (id: string) => void;
	getPostById: (id: string) => PostData | undefined;

	// Comment management
	addComment: (postId: string, content: string, author: PostAuthor) => void;
	addReply: (postId: string, commentId: string, content: string, author: PostAuthor) => void;
	updateComment: (postId: string, commentId: string, content: string) => void;
	updateReply: (postId: string, commentId: string, replyId: string, content: string) => void;
	deleteComment: (postId: string, commentId: string) => void;

	// Likes with tracking
	togglePostLike: (postId: string) => void;
	toggleCommentLike: (postId: string, commentId: string) => void;
	toggleReplyLike: (postId: string, commentId: string, replyId: string) => void;
	isPostLiked: (postId: string) => boolean;
	isCommentLiked: (commentId: string) => boolean;
	isReplyLiked: (replyId: string) => boolean;

	isLoading: boolean;
}

const PostStoreContext = createContext<PostStoreContextType | undefined>(undefined);

export function PostStoreProvider({ children }: { children: React.ReactNode }) {
	const [posts, setPosts] = useState<PostData[]>([]);
	const [users, setUsers] = useState<PostAuthor[]>([]);
	const [userLikes, setUserLikes] = useState<UserLikes>({
		posts: new Set(),
		comments: new Set(),
		replies: new Set()
	});
	const [isLoading, setIsLoading] = useState(true);

	// Initialize data
	useEffect(() => {
		const fetchData = async () => {
			setIsLoading(true);

			await new Promise(resolve => setTimeout(resolve, 800));

			const savedPosts = localStorage.getItem(POSTS_STORAGE_KEY);
			const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);
			const savedLikes = localStorage.getItem(LIKES_STORAGE_KEY);

			if (savedPosts) {
				setPosts(JSON.parse(savedPosts));
			} else {
				setPosts(INITIAL_MOCK_POSTS);
				localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(INITIAL_MOCK_POSTS));
			}

			if (savedUsers) {
				setUsers(JSON.parse(savedUsers));
			} else {
				setUsers(MOCK_USERS);
				localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(MOCK_USERS));
			}

			if (savedLikes) {
				const parsed = JSON.parse(savedLikes);
				setUserLikes({
					posts: new Set(parsed.posts || []),
					comments: new Set(parsed.comments || []),
					replies: new Set(parsed.replies || [])
				});
			}

			setIsLoading(false);
		};

		fetchData();
	}, []);

	// Persistence
	useEffect(() => {
		if (!isLoading && posts.length > 0) {
			localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
		}
	}, [posts, isLoading]);

	useEffect(() => {
		if (!isLoading) {
			const likesData = {
				posts: Array.from(userLikes.posts),
				comments: Array.from(userLikes.comments),
				replies: Array.from(userLikes.replies)
			};
			localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likesData));
		}
	}, [userLikes, isLoading]);

	const addPost = useCallback((data: Omit<PostData, 'id' | 'createdAt' | 'updatedAt' | 'commentCount' | 'likeCount' | 'shareCount' | 'reportCount'>) => {
		const newPost: PostData = {
			...data,
			id: `p-${Date.now()}`,
			commentCount: 0,
			likeCount: 0,
			shareCount: 0,
			reportCount: 0,
			comments: [],
			activityLogs: [
				{
					id: `l-${Date.now()}`,
					timestamp: new Date().toISOString(),
					content: 'Post created',
					status: data.status,
					by: 'Admin'
				}
			],
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString(),
		};
		setPosts(prev => [newPost, ...prev]);
	}, []);

	const updatePost = useCallback((id: string, updates: Partial<PostData>) => {
		setPosts(prev => prev.map(p => {
			if (p.id === id) {
				const logs = [...(p.activityLogs || [])];

				if (updates.status && updates.status !== p.status) {
					logs.push({
						id: `l-${Date.now()}`,
						timestamp: new Date().toISOString(),
						content: `Post status updated to ${updates.status}`,
						status: updates.status,
						by: 'Admin'
					});
				}

				if (updates.content && updates.content !== p.content) {
					logs.push({
						id: `l-${Date.now()}-edit`,
						timestamp: new Date().toISOString(),
						content: 'Post content edited',
						status: p.status,
						by: 'Admin'
					});
				}

				return { ...p, ...updates, activityLogs: logs, updatedAt: new Date().toISOString() };
			}
			return p;
		}));
	}, []);

	const deletePost = useCallback((id: string) => {
		setPosts(prev => prev.filter(p => p.id !== id));
	}, []);

	const getPostById = useCallback((id: string) => {
		return posts.find(p => p.id === id);
	}, [posts]);

	// Comment Management
	const addComment = useCallback((postId: string, content: string, author: PostAuthor) => {
		setPosts(prev => prev.map(p => {
			if (p.id === postId) {
				const newComment: CommentData = {
					id: `c-${Date.now()}`,
					author,
					content,
					createdAt: new Date().toISOString(),
					likeCount: 0,
					reportCount: 0,
					replies: []
				};

				const updatedComments = [newComment, ...(p.comments || [])];
				const totalComments = updatedComments.reduce((total, comment) => {
					return total + 1 + (comment.replies?.length || 0);
				}, 0);

				return {
					...p,
					comments: updatedComments,
					commentCount: totalComments,
					updatedAt: new Date().toISOString()
				};
			}
			return p;
		}));
	}, []);

	const addReply = useCallback((postId: string, commentId: string, content: string, author: PostAuthor) => {
		setPosts(prev => prev.map(p => {
			if (p.id === postId) {
				const updatedComments = (p.comments || []).map(comment => {
					if (comment.id === commentId) {
						const newReply: ReplyData = {
							id: `r-${Date.now()}`,
							author,
							content,
							createdAt: new Date().toISOString(),
							likeCount: 0,
							reportCount: 0
						};
						return {
							...comment,
							replies: [...(comment.replies || []), newReply]
						};
					}
					return comment;
				});

				const totalComments = updatedComments.reduce((total, comment) => {
					return total + 1 + (comment.replies?.length || 0);
				}, 0);

				return {
					...p,
					comments: updatedComments,
					commentCount: totalComments,
					updatedAt: new Date().toISOString()
				};
			}
			return p;
		}));
	}, []);

	const updateComment = useCallback((postId: string, commentId: string, content: string) => {
		setPosts(prev => prev.map(p => {
			if (p.id === postId) {
				const updatedComments = (p.comments || []).map(comment => {
					if (comment.id === commentId) {
						return { ...comment, content };
					}
					return comment;
				});
				return {
					...p,
					comments: updatedComments,
					updatedAt: new Date().toISOString()
				};
			}
			return p;
		}));
	}, []);

	const updateReply = useCallback((postId: string, commentId: string, replyId: string, content: string) => {
		setPosts(prev => prev.map(p => {
			if (p.id === postId) {
				const updatedComments = (p.comments || []).map(comment => {
					if (comment.id === commentId) {
						const updatedReplies = (comment.replies || []).map(reply => {
							if (reply.id === replyId) {
								return { ...reply, content };
							}
							return reply;
						});
						return { ...comment, replies: updatedReplies };
					}
					return comment;
				});
				return {
					...p,
					comments: updatedComments,
					updatedAt: new Date().toISOString()
				};
			}
			return p;
		}));
	}, []);

	const deleteComment = useCallback((postId: string, commentId: string) => {
		setPosts(prev => prev.map(p => {
			if (p.id === postId) {
				const updatedComments = (p.comments || []).filter(c => c.id !== commentId);
				const totalComments = updatedComments.reduce((total, comment) => {
					return total + 1 + (comment.replies?.length || 0);
				}, 0);

				return {
					...p,
					comments: updatedComments,
					commentCount: totalComments,
					updatedAt: new Date().toISOString()
				};
			}
			return p;
		}));
	}, []);

	// Like System with Tracking
	const togglePostLike = useCallback((postId: string) => {
		const isLiked = userLikes.posts.has(postId);

		setPosts(prev => prev.map(p => {
			if (p.id === postId) {
				return {
					...p,
					likeCount: isLiked ? p.likeCount - 1 : p.likeCount + 1,
					updatedAt: new Date().toISOString()
				};
			}
			return p;
		}));

		setUserLikes(prev => {
			const newPosts = new Set(prev.posts);
			if (isLiked) {
				newPosts.delete(postId);
			} else {
				newPosts.add(postId);
			}
			return { ...prev, posts: newPosts };
		});
	}, [userLikes.posts]);

	const toggleCommentLike = useCallback((postId: string, commentId: string) => {
		const isLiked = userLikes.comments.has(commentId);

		setPosts(prev => prev.map(p => {
			if (p.id === postId) {
				const updatedComments = (p.comments || []).map(comment => {
					if (comment.id === commentId) {
						return {
							...comment,
							likeCount: isLiked ? comment.likeCount - 1 : comment.likeCount + 1
						};
					}
					return comment;
				});
				return { ...p, comments: updatedComments, updatedAt: new Date().toISOString() };
			}
			return p;
		}));

		setUserLikes(prev => {
			const newComments = new Set(prev.comments);
			if (isLiked) {
				newComments.delete(commentId);
			} else {
				newComments.add(commentId);
			}
			return { ...prev, comments: newComments };
		});
	}, [userLikes.comments]);

	const toggleReplyLike = useCallback((postId: string, commentId: string, replyId: string) => {
		const isLiked = userLikes.replies.has(replyId);

		setPosts(prev => prev.map(p => {
			if (p.id === postId) {
				const updatedComments = (p.comments || []).map(comment => {
					if (comment.id === commentId) {
						const updatedReplies = (comment.replies || []).map(reply => {
							if (reply.id === replyId) {
								return {
									...reply,
									likeCount: isLiked ? reply.likeCount - 1 : reply.likeCount + 1
								};
							}
							return reply;
						});
						return { ...comment, replies: updatedReplies };
					}
					return comment;
				});
				return { ...p, comments: updatedComments, updatedAt: new Date().toISOString() };
			}
			return p;
		}));

		setUserLikes(prev => {
			const newReplies = new Set(prev.replies);
			if (isLiked) {
				newReplies.delete(replyId);
			} else {
				newReplies.add(replyId);
			}
			return { ...prev, replies: newReplies };
		});
	}, [userLikes.replies]);

	const isPostLiked = useCallback((postId: string) => {
		return userLikes.posts.has(postId);
	}, [userLikes.posts]);

	const isCommentLiked = useCallback((commentId: string) => {
		return userLikes.comments.has(commentId);
	}, [userLikes.comments]);

	const isReplyLiked = useCallback((replyId: string) => {
		return userLikes.replies.has(replyId);
	}, [userLikes.replies]);

	const value = useMemo(() => ({
		posts,
		users,
		addPost,
		updatePost,
		deletePost,
		getPostById,
		addComment,
		addReply,
		updateComment,
		updateReply,
		deleteComment,
		togglePostLike,
		toggleCommentLike,
		toggleReplyLike,
		isPostLiked,
		isCommentLiked,
		isReplyLiked,
		isLoading,
	}), [posts, users, addPost, updatePost, deletePost, getPostById, addComment, addReply, updateComment, updateReply, deleteComment, togglePostLike, toggleCommentLike, toggleReplyLike, isPostLiked, isCommentLiked, isReplyLiked, isLoading]);

	return (
		<PostStoreContext.Provider value={value}>
			{children}
		</PostStoreContext.Provider>
	);
}

export function usePostStore() {
	const context = useContext(PostStoreContext);
	if (context === undefined) {
		throw new Error('usePostStore must be used within a PostStoreProvider');
	}
	return context;
}
