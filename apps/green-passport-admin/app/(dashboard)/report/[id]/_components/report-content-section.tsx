'use client';

import { MessageSquare, CornerDownRight, FileText } from 'lucide-react';
import { ReportData, ReportType } from '../../_lib/type';
import { PostData } from '../../../post/_lib/type';
import { PostContentBlock } from './post-content-block';
import { CommentContentBlock } from './comment-content-block';
import { ReplyContentBlock } from './reply-content-block';
import { ContentReportsTable } from './content-reports-table';
import { Button } from '@/components/ui/button';
import { useReportStore } from '../../_lib/store';

interface ReportContentSectionProps {
  report: ReportData;
  post?: PostData;
  allReports: ReportData[];
  onReject: () => void;
  onHide: () => void;
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ReportContentSection({
  report,
  post,
  allReports,
  onReject,
  onHide,
}: ReportContentSectionProps) {
  if (!post) {
    return (
      <Card className="rounded-[20px] shadow-sm border-border">
        <CardContent className="p-8 text-center text-muted-foreground">
          Content not found (Post ID: {report.postId})
        </CardContent>
      </Card>
    );
  }

  // Get all reports for this specific content
  const contentReports = allReports.filter(r => r.targetId === report.targetId);

  // Dummy images for demonstration
  const dummyImages = [
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
  ];

  const renderContent = () => {
    const typeConfig = {
      [ReportType.POST]: { label: 'Post', icon: FileText },
      [ReportType.COMMENT]: { label: 'Comment', icon: MessageSquare },
      [ReportType.REPLY]: { label: 'Reply', icon: CornerDownRight },
    };
    const config = typeConfig[report.type];

    return (
      <Card className="shadow-sm border-border rounded-[20px] overflow-hidden">
        <CardHeader className="bg-muted/5 border-b">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <config.icon className="w-4 h-4 text-primary" />
            {config.label} Content
          </CardTitle>
        </CardHeader>
        <CardContent className="">
          {report.type === ReportType.POST && (
            <PostContentBlock
              author={post.author}
              content={post.content}
              createdAt={post.createdAt}
              images={post.images || dummyImages}
            />
          )}

          {report.type === ReportType.COMMENT && (() => {
            const comment = post.comments?.find(c => c.id === report.targetId);
            if (!comment) return <div className="text-muted-foreground">Comment not found</div>;
            return (
              <div className="rounded-xl p-4 border-2 space-y-4" style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}>
                <PostContentBlock
                  author={post.author}
                  content={post.content}
                  createdAt={post.createdAt}
                  images={post.images || dummyImages}
                  showBorder={false}
                  backgroundColor="#FFFFFF"
                />
                <CommentContentBlock author={comment.author} content={comment.content} isReported={true} />
              </div>
            );
          })()}

          {report.type === ReportType.REPLY && (() => {
            let foundComment = null;
            let foundReply = null;
            for (const c of post.comments || []) {
              const r = c.replies?.find(rep => rep.id === report.targetId);
              if (r) {
                foundComment = c;
                foundReply = r;
                break;
              }
            }
            if (!foundComment || !foundReply) return <div className="text-muted-foreground">Reply not found</div>;
            return (
              <div className="rounded-xl p-4 border-2" style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}>
                <CommentContentBlock author={foundComment.author} content={foundComment.content} isReported={false} />
                <ReplyContentBlock author={foundReply.author} content={foundReply.content} />
              </div>
            );
          })()}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Section: Content wrapped in Card */}
      {renderContent()}

      {/* Bottom Section: Reports Table wrapped in Card */}
      <Card className="shadow-sm border-border rounded-[20px] overflow-hidden">
        <CardHeader className="bg-muted/5 border-b">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" />
            Report History
          </CardTitle>
        </CardHeader>
        <CardContent className="">
          <ContentReportsTable
            reports={contentReports}
            contentType={report.type.toLowerCase() as 'post' | 'comment' | 'reply'}
          />
        </CardContent>
      </Card>

    </div>
  );
}
