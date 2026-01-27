import { Media } from './media';
import { User } from './user';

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
