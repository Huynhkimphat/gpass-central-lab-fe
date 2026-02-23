
'use client';

import { AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ReportData, ReportType } from '../../_lib/type';
import { PostData, CommentData, ReplyData, PostAuthor } from '../../../post/_lib/type';
import { useReportStore } from '../../_lib/store';

interface ReportContentCardProps {
  report: ReportData;
  post?: PostData;
}

export function ReportContentCard({ report, post }: ReportContentCardProps) {
  const { getTargetContent } = useReportStore();

  if (!post) {
    return (
      <Card className='shadow-sm border-border rounded-[20px] h-full flex items-center justify-center min-h-[200px]'>
        <p className='text-muted-foreground'>Content not found (Post ID: {report.postId})</p>
      </Card>
    );
  }

  const resolved = getTargetContent(report);
  let targetContent: string | null = resolved?.content || null;
  let targetAuthor: PostAuthor | null = resolved?.author || null;
  let contextContent: React.ReactNode | null = null;
  let itemStatus: string = 'active';

  // Logic for context (breadcrumbs/parents) and item-specific status
  if (report.type === ReportType.POST) {
    itemStatus = post.status;
  } else if (report.type === ReportType.COMMENT) {
    const comment = post.comments?.find(c => c.id === report.targetId);
    if (comment) {
      itemStatus = (comment as any).status || 'active';
      // Context is Post
      contextContent = (
        <div className='bg-muted/30 p-4 rounded-xl mb-4 text-sm text-muted-foreground border border-dashed'>
          <div className='font-medium mb-1 flex items-center gap-2'>
            <Badge variant='outline' className='text-[10px] h-5'>Parent Post</Badge>
            by {post.author.fullName}
          </div>
          {post.content}
        </div>
      );
    }
  } else if (report.type === ReportType.REPLY) {
    // Find comment then reply
    let foundComment: CommentData | undefined;
    let foundReply: ReplyData | undefined;

    for (const c of post.comments || []) {
      const r = c.replies?.find(rep => rep.id === report.targetId);
      if (r) {
        foundComment = c;
        foundReply = r;
        break;
      }
    }

    if (foundReply && foundComment) {
      itemStatus = (foundReply as any).status || 'active';
      // Context is Comment
      contextContent = (
        <div className='bg-muted/30 p-4 rounded-xl mb-4 text-sm text-muted-foreground border border-dashed'>
          <div className='font-medium mb-1 flex items-center gap-2'>
            <Badge variant='outline' className='text-[10px] h-5'>Parent Comment</Badge>
            by {foundComment.author.fullName}
          </div>
          {foundComment.content}
        </div>
      );
    }
  }

  if (!targetContent) {
    return (
      <Card className='shadow-sm border-border rounded-[20px] h-full flex items-center justify-center min-h-[200px]'>
        <CardContent className='pt-6 text-center space-y-2'>
          <AlertTriangle className='w-8 h-8 text-muted-foreground mx-auto opacity-50' />
          <p className='text-muted-foreground'>Target content not found or deleted.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className='shadow-sm border-border rounded-[20px] h-full flex flex-col'>
      <CardHeader className='bg-muted/5 border-b py-4'>
        <CardTitle className='text-base font-semibold flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <AlertTriangle className='w-4 h-4 text-primary' />
            Reported Content
            {itemStatus === 'hidden' && (
              <Badge variant='destructive' className='text-xs'>Hidden</Badge>
            )}
            {itemStatus === 'active' && (
              <Badge variant='outline' className='text-xs text-green-600 border-green-200 bg-green-50'>Active</Badge>
            )}
          </div>
          <Badge variant='secondary'>{report.type}</Badge>
        </CardTitle>
        <CardDescription>
          Review the specific content that was flagged.
        </CardDescription>
      </CardHeader>
      <CardContent className='pt-6 flex-1'>
        {contextContent}

        <div className='border-l-4 border-destructive/50 pl-4 py-1 bg-destructive/5 rounded-r-xl p-4'>
          <div className='flex items-center gap-3 mb-3'>
            <Avatar className='size-10'>
              <AvatarImage src={targetAuthor?.avatarUrl} />
              <AvatarFallback>{targetAuthor?.fullName?.[0]}</AvatarFallback>
            </Avatar>
            <div>
              <div className='font-medium'>{targetAuthor?.fullName}</div>
              <div className='text-xs text-muted-foreground'>Author of reported content</div>
            </div>
          </div>
          <div className='text-base leading-relaxed whitespace-pre-wrap'>
            {targetContent}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
