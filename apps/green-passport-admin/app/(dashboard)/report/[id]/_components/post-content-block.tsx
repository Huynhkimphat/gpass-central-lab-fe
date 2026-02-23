'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PostAuthor } from '../../../post/_lib/type';
import { formatDistanceToNow } from 'date-fns';

import { ImagePreview } from '@/components/image-preview';

interface PostContentBlockProps {
  author: PostAuthor;
  content: string;
  createdAt: string;
  images?: string[];
  showBorder?: boolean;
  backgroundColor?: string;
  borderColor?: string;
}

const CHAR_LIMIT = 200;

export function PostContentBlock({
  author,
  content,
  createdAt,
  images = [],
  showBorder = true,
  backgroundColor = '#FFFBEB',
  borderColor = '#FBBF24',
}: PostContentBlockProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const needsTruncation = content.length > CHAR_LIMIT;
  const displayContent = needsTruncation && !isExpanded
    ? content.slice(0, CHAR_LIMIT) + '...'
    : content;

  const timeAgo = formatDistanceToNow(new Date(createdAt), { addSuffix: true });

  return (
    <div
      className={`rounded-xl p-4 ${showBorder ? 'border-2' : ''}`}
      style={{
        backgroundColor,
        borderColor: showBorder ? borderColor : 'transparent'
      }}
    >
      <div className="flex gap-3">
        {/* Left: Avatar and Content */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <Avatar className="size-10">
              <AvatarImage src={author.avatarUrl} />
              <AvatarFallback>{author.fullName?.[0]}</AvatarFallback>
            </Avatar>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm">{author.fullName}</span>
              {author.isKol && (
                <CheckCircle2 className="w-4 h-4 text-blue-500 fill-blue-500" />
              )}
              <span className="text-xs text-muted-foreground">• {timeAgo}</span>
            </div>
          </div>

          <div className="text-sm leading-relaxed whitespace-pre-wrap mb-2">
            {displayContent}
          </div>

          {needsTruncation && (
            <Button
              variant="link"
              size="sm"
              className="h-auto p-0 text-xs font-semibold"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? 'See less' : 'See more'}
            </Button>
          )}
        </div>

        {/* Right: Images */}
        {images.length > 0 && (
          <div className="flex gap-2 flex-shrink-0">
            {images.slice(0, 2).map((image, idx) => (
              <div
                key={idx}
                className="relative w-24 h-24 rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setPreviewIndex(idx)}
              >
                <img
                  src={image}
                  alt={`Post image ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                {idx === 1 && images.length > 2 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      +{images.length - 2}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <ImagePreview
        images={images}
        isOpen={previewIndex !== null}
        initialIndex={previewIndex || 0}
        onClose={() => setPreviewIndex(null)}
      />
    </div>
  );
}
