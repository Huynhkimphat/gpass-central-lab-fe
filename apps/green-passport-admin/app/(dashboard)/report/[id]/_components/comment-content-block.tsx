'use client';

import { CheckCircle2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PostAuthor } from '../../../post/_lib/type';

interface CommentContentBlockProps {
  author: PostAuthor;
  content: string;
  isReported?: boolean;
}

export function CommentContentBlock({
  author,
  content,
  isReported = false,
}: CommentContentBlockProps) {
  const backgroundColor = isReported ? '#FFFBEB' : '#FFFFFF';
  const borderColor = isReported ? '#FBBF24' : '#E5E7EB';

  return (
    <div
      className="rounded-xl p-4 border-2"
      style={{ backgroundColor, borderColor }}
    >
      <div className="flex items-start gap-3">
        <Avatar className="size-8">
          <AvatarImage src={author.avatarUrl} />
          <AvatarFallback>{author.fullName?.[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm">{author.fullName}</span>
            {author.isKol && (
              <CheckCircle2 className="w-4 h-4 text-blue-500 fill-blue-500" />
            )}
          </div>
          <div className="text-sm leading-relaxed whitespace-pre-wrap">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
}
