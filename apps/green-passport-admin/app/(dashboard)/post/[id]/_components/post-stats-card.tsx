'use client';

import { BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PostData } from '../../_lib/type';

interface PostStatsCardProps {
  post: PostData;
  actualCommentCount: number;
}

export function PostStatsCard({ post, actualCommentCount }: PostStatsCardProps) {
  return (
    <Card className='shadow-sm border-border rounded-[20px]'>
      <CardHeader className='bg-muted/5 border-b py-4'>
        <CardTitle className='text-base font-semibold flex items-center gap-2'>
          <BarChart3 className='w-4 h-4 text-primary' />
          Post Statistics
        </CardTitle>
      </CardHeader>
      <CardContent className='pt-6 space-y-5'>
        <div className='grid grid-cols-2 gap-4'>
          <div className='p-4 rounded-2xl bg-muted/30 border border-border/50 text-center'>
            <p className='text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1'>
              Engagement
            </p>
            <p className='text-2xl font-black text-foreground'>
              {((post.likeCount + actualCommentCount) / 5).toFixed(1)}%
            </p>
          </div>
          <div className='p-4 rounded-2xl bg-muted/30 border border-border/50 text-center'>
            <p className='text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1'>
              Reach
            </p>
            <p className='text-2xl font-black text-foreground'>High</p>
          </div>
        </div>
        <Separator />
        <div className='space-y-3.5'>
          <div className='flex justify-between items-center text-sm'>
            <span className='text-muted-foreground font-medium'>Total Likers</span>
            <span className='font-bold text-foreground'>{post.likeCount}</span>
          </div>
          <div className='flex justify-between items-center text-sm'>
            <span className='text-muted-foreground font-medium'>Total Shares</span>
            <span className='font-bold text-foreground'>{post.shareCount}</span>
          </div>
          <div className='flex justify-between items-center text-sm'>
            <span className='text-muted-foreground font-medium'>Report Frequency</span>
            <Badge
              variant={post.reportCount > 0 ? 'destructive' : 'secondary'}
              className='rounded-full text-[10px] px-2'
            >
              {post.reportCount > 5 ? 'Critical' : post.reportCount > 0 ? 'Moderate' : 'Zero'}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
