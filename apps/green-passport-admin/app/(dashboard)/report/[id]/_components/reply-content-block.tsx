'use client';

import { CheckCircle2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PostAuthor } from '../../../post/_lib/type';

interface ReplyContentBlockProps {
  author: PostAuthor;
  content: string;
}

export function ReplyContentBlock({
  author,
  content,
}: ReplyContentBlockProps) {
  return (
    <div className="flex gap-0">
      {/* Connection line */}
      <div className="flex flex-col h-16 items-center mr-4 ml-10">
        <div className="w-px flex-1 bg-gray-300"></div>
      </div>

      {/* Horizontal connector */}
      <div className="relative">
        <div className="absolute left-[-16px] top-16 w-8 h-px bg-gray-300"></div>

        {/* Reply content */}
        <div
          className="ml-4 mt-6 rounded-xl p-4 border-2"
          style={{ backgroundColor: '#FFFBEB', borderColor: '#FBBF24' }}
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
      </div>
    </div>
  );
}
