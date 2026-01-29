export interface Comment {
  id: string;
  postId: string;
  content: string;
  media: Media[];
  badwords: number;
  createdAt: number;
  updatedAt: number;
  likeCount: number;
  replyCount: number;
  isLiked: boolean;
  user: User;
}

export interface Media {
  id: string;
  sizeInBytes: number;
  name: string;
  mimeType: string;
  host: string;
  path: string;
}

export interface Post {
  id: string;
  content: string;
  badwords: number;
  createdAt: number;
  updatedAt: number;
  lastActive: number;
  user: User;
  media: Media[];
  likeCount: number;
  commentCount: number;
  shareCount: number;
  viewCount: number;
  visibility: number;
  isLiked: boolean;
}

export interface User {
  id: string;
  nickname: string;
  avatar: string;
  firstName: string;
  lastName: string;
  userName: string;
  isKol: boolean;
  status: string;
  followingCount: number;
  followerCount: number;
  lastActiveAt: string;
  createdAt: number;
}
