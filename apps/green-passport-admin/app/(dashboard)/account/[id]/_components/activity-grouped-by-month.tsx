'use client';

import { Separator } from '@/components/ui/separator';
import {
  CommentActivity,
  CommentActivityProps,
  FollowingActivity,
  FollowingActivityProps,
  GainedFollowerActivity,
  GainedFollowerActivityProps,
  PublishPostActivity,
  PublishPostActivityProps,
  ShareActivity,
  ShareActivityProps,
} from './activity-item';

export interface ActivityGroupedByMonthProps {
  time: string;
  posts?: PublishPostActivityProps;
  comments?: CommentActivityProps;
  shares?: ShareActivityProps;
  following?: FollowingActivityProps;
  followers?: GainedFollowerActivityProps;
}

export const ActivityGroupedByMonth = ({
  time,
  posts,
  comments,
  shares,
  followers,
  following,
}: ActivityGroupedByMonthProps) => {
  const hasActivities = !!(posts || comments || shares || following || followers);

  return (
    <div className='flex flex-col gap-2'>
      <span className='text-[13px] font-medium text-foreground'>{time}</span>
      <Separator />
      {!hasActivities ? (
        <div className='py-7 flex justify-center'>
          <span className='text-[13px] font-light text-muted-foreground'>
            No activities in {time}
          </span>
        </div>
      ) : (
        <div className='flex flex-col gap-4 mt-2'>
          {posts && <PublishPostActivity {...posts} />}
          {comments && <CommentActivity {...comments} />}
          {shares && <ShareActivity {...shares} />}
          {following && <FollowingActivity {...following} />}
          {followers && <GainedFollowerActivity {...followers} />}
        </div>
      )}
    </div>
  );
};
