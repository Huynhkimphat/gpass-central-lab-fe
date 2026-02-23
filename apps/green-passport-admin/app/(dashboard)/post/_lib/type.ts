import { PageProps, PaginationData, Sort } from '@/types/common';

export enum PostStatus {
  ACTIVE = 'active',
  HIDDEN = 'hidden',
}

export interface PostAuthor {
  id: string;
  fullName: string;
  avatarUrl?: string;
  isKol?: boolean;
}

export interface PostLocation {
  type: 'personal' | 'group';
  id?: string;
  name: string;
}

export interface ReplyData {
  id: string;
  author: PostAuthor;
  content: string;
  createdAt: string;
  likeCount: number;
  reportCount: number;
  status?: PostStatus;
}

export interface CommentData {
  id: string;
  author: PostAuthor;
  content: string;
  createdAt: string;
  likeCount: number;
  reportCount: number;
  replies: ReplyData[];
  status?: PostStatus;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  content: string;
  status: PostStatus;
  by: string;
}

export interface PostData {
  id: string;
  content: string;
  author: PostAuthor;
  location: PostLocation;
  status: PostStatus;
  createdAt: string;
  updatedAt: string;
  commentCount: number;
  likeCount: number;
  shareCount: number;
  reportCount: number;
  images?: string[];
  comments?: CommentData[];
  activityLogs?: ActivityLog[];
}

export interface PostTableResponse {
  message: string;
  pagination: PaginationData;
  data: PostData[];
}

export interface PostSearchParams {
  postId?: string;
  createdBy?: string;
  status?: PostStatus;
  createFrom?: string;
  createTo?: string;
  page: number;
  limit: number;
  sort?: Sort;
}

export interface PostPageProps extends PageProps<'/post'> {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export interface PostDetailPageProps extends PageProps<'/post/[id]'> {
  params: Promise<{ id: string }>;
}
