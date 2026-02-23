'use client';

import { ShieldCheck, Globe, ShieldOff, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PostData, PostStatus } from '../../_lib/type';

interface PostModerationCardProps {
  post: PostData;
  onToggleStatus: () => void;
}

export function PostModerationCard({ post, onToggleStatus }: PostModerationCardProps) {
  return (
    <Card className='shadow-sm border-border rounded-[20px]'>
      <CardHeader className='bg-muted/5 border-b py-4'>
        <CardTitle className='text-base font-semibold flex items-center gap-2'>
          <ShieldCheck className='w-4 h-4 text-primary' />
          Moderation
        </CardTitle>
      </CardHeader>
      <CardContent className='pt-6 space-y-4'>
        <div className='flex items-center justify-between p-4 rounded-xl border border-border bg-muted/5'>
          <div className='flex items-center gap-3'>
            <div className={`p-2.5 rounded-xl ${post.status === PostStatus.ACTIVE
              ? 'bg-green-100 text-green-600'
              : 'bg-orange-100 text-orange-600'
              }`}>
              {post.status === PostStatus.ACTIVE ? (
                <Globe className='size-5' />
              ) : (
                <ShieldOff className='size-5' />
              )}
            </div>
            <div className='flex flex-col'>
              <span className='text-sm font-bold capitalize'>{post.status}</span>
              <span className='text-[11px] text-muted-foreground font-medium'>
                Current Visibility
              </span>
            </div>
          </div>
          <Button
            variant='secondary'
            size='sm'
            className='text-xs h-8 px-4 rounded-lg'
            onClick={onToggleStatus}
          >
            Switch
          </Button>
        </div>

        {post.reportCount > 0 && (
          <div className='flex items-center gap-3 p-4 rounded-xl border border-destructive/20 bg-destructive/5 text-destructive'>
            <AlertTriangle className='size-5' />
            <div className='flex flex-col'>
              <span className='text-sm font-bold text-destructive'>
                {post.reportCount} Active Reports
              </span>
              <span className='text-[10px] font-medium opacity-80'>
                This content has been flagged
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
