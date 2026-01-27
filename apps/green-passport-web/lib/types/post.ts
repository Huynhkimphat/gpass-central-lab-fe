import { Media } from './media';
import { User } from './user';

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
