'use client';

import { format } from 'date-fns';
import { History } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PostData, PostStatus } from '../../_lib/type';

interface PostActivityLogCardProps {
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

export function PostActivityLogCard({ post }: PostActivityLogCardProps) {
  return (
    <Card className='shadow-sm border-border rounded-[28px] overflow-hidden border-2'>
      <CardHeader className='bg-muted/5 border-b py-5 pl-8'>
        <CardTitle className='text-lg font-bold flex items-center gap-3'>
          <History className='w-5 h-5 text-primary' />
          Administrator Audit Log
        </CardTitle>
      </CardHeader>
      <CardContent className='p-0'>
        <Table>
          <TableHeader className='bg-muted/30'>
            <TableRow className='hover:bg-transparent border-b'>
              <TableHead className='w-[220px] font-black pl-8 uppercase text-[10px] tracking-widest text-muted-foreground'>
                Timestamp
              </TableHead>
              <TableHead className='font-black uppercase text-[10px] tracking-widest text-muted-foreground'>
                Action Content
              </TableHead>
              <TableHead className='w-[150px] font-black text-center uppercase text-[10px] tracking-widest text-muted-foreground'>
                Status Result
              </TableHead>
              <TableHead className='w-[200px] font-black text-right pr-8 uppercase text-[10px] tracking-widest text-muted-foreground'>
                Performed By
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {post.activityLogs && post.activityLogs.length > 0 ? (
              post.activityLogs.map((log) => (
                <TableRow key={log.id} className='hover:bg-muted/20 border-b last:border-0'>
                  <TableCell className='text-[12px] text-muted-foreground font-medium pl-8 py-4'>
                    {safeFormatDate(log.timestamp, 'PPpp')}
                  </TableCell>
                  <TableCell className='font-bold text-sm'>{log.content}</TableCell>
                  <TableCell className='text-center'>
                    <Badge
                      variant={log.status === PostStatus.ACTIVE ? 'default' : 'secondary'}
                      className='rounded-full text-[10px] px-3 font-bold'
                    >
                      {log.status}
                    </Badge>
                  </TableCell>
                  <TableCell className='text-right pr-8 font-black text-primary/80'>
                    {log.by}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className='h-32 text-center text-muted-foreground italic font-medium'>
                  Zero activity records found for this post.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
