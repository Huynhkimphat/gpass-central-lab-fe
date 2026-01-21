import { cn } from '@/lib/utils';

import { type Post as PostType } from '../../types';
import { MediaGallery } from '../media-gallery';
import { PostContent } from './post-content';
import { PostHeader } from './post-header';
import { PostReactions } from './post-reactions';

interface PostProps {
  post: PostType;
  className?: string;
}

export function Post({ post, className }: PostProps) {
  return (
    <div className={cn('rounded-lg bg-white shadow-sm', className)}>
      <PostHeader post={post} />

      <PostContent content={post.content} />

      <MediaGallery media={post.media || []} />

      <PostReactions post={post} />
    </div>
  );
}
