'use client';

import { format } from 'date-fns';
import { Clock, Calendar, History } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PostData } from '../../_lib/type';

interface PostHistoryCardProps {
  post: PostData;
}

const safeFormatDate = (dateString: string | undefined, formatStr: string = 'PPP p') => {
  if (!dateString) return 'N/A';
  try {
    return format(new Date(dateString), formatStr);
  } catch (e) {
    return 'N/A';
  }
};

export function PostHistoryCard({ post }: PostHistoryCardProps) {
  return (
    <Card className='shadow-sm border-border rounded-[20px]'>
      <CardHeader className='bg-muted/5 border-b py-4'>
        <CardTitle className='text-base font-semibold flex items-center gap-2'>
          <Clock className='w-4 h-4 text-primary' />
          Post History
        </CardTitle>
      </CardHeader>
      <CardContent className='pt-6 space-y-5'>
        <div className='flex items-start gap-3'>
          <Calendar className='w-4 h-4 text-muted-foreground mt-0.5' />
          <div className='flex flex-col gap-0.5'>
            <span className='text-[12px] font-bold text-muted-foreground uppercase tracking-wider'>
              Created Date
            </span>
            <p className='text-sm font-semibold'>{safeFormatDate(post.createdAt)}</p>
          </div>
        </div>
        <Separator />
        <div className='flex items-start gap-3'>
          <History className='w-4 h-4 text-muted-foreground mt-0.5' />
          <div className='flex flex-col gap-0.5'>
            <span className='text-[12px] font-bold text-muted-foreground uppercase tracking-wider'>
              Last Activity
            </span>
            <p className='text-sm font-semibold'>{safeFormatDate(post.updatedAt)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
