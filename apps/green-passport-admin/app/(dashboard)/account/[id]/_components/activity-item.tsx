'use client';

import { ReactNode } from 'react';
import {
  IconAlignBoxLeftMiddle,
  IconEye,
  IconMessageCircle,
  IconShare,
  IconUserPlus,
} from '@tabler/icons-react';

interface ActivityIconProps {
  children: ReactNode;
}

const ActivityIcon = ({ children }: ActivityIconProps) => {
  return (
    <div className='w-8 h-8 rounded-full flex justify-center items-center bg-muted/50'>
      {children}
    </div>
  );
};

export interface PublishPostActivityProps {
  postCount: number;
}

export const PublishPostActivity = ({ postCount }: PublishPostActivityProps) => {
  return (
    <div className='flex flex-row gap-4 items-start'>
      <ActivityIcon>
        <IconAlignBoxLeftMiddle className='text-muted-foreground' size={20} />
      </ActivityIcon>
      <div className='flex flex-col'>
        <span className='text-[13px] font-medium text-muted-foreground'>
          Posts
        </span>
        <span className='text-[13px] font-light text-muted-foreground'>
          {`${postCount} posts published`}
        </span>
      </div>
    </div>
  );
};

export interface CommentActivityProps {
  commentCount: number;
}

export const CommentActivity = ({ commentCount }: CommentActivityProps) => {
  return (
    <div className='flex flex-row gap-4 items-start'>
      <ActivityIcon>
        <IconMessageCircle className='text-muted-foreground' size={20} />
      </ActivityIcon>
      <div className='flex flex-col'>
        <span className='text-[13px] font-medium text-muted-foreground'>
          Comments
        </span>
        <span className='text-[13px] font-light text-muted-foreground'>
          {`${commentCount} comments made on community posts`}
        </span>
      </div>
    </div>
  );
};

export interface ShareActivityProps {
  shareCount: number;
}

export const ShareActivity = ({ shareCount }: ShareActivityProps) => {
  return (
    <div className='flex flex-row gap-4 items-start'>
      <ActivityIcon>
        <IconShare className='text-muted-foreground' size={20} />
      </ActivityIcon>
      <div className='flex flex-col'>
        <span className='text-[13px] font-medium text-muted-foreground'>
          Shares
        </span>
        <span className='text-[13px] font-light text-muted-foreground'>
          {`${shareCount} posts shared from other community members`}
        </span>
      </div>
    </div>
  );
};

export interface FollowingActivityProps {
  followingCount: number;
}

export const FollowingActivity = ({ followingCount }: FollowingActivityProps) => {
  return (
    <div className='flex flex-row gap-4 items-start'>
      <ActivityIcon>
        <IconEye className='text-muted-foreground' size={20} />
      </ActivityIcon>
      <div className='flex flex-col'>
        <span className='text-[13px] font-medium text-muted-foreground'>
          Follows
        </span>
        <span className='text-[13px] font-light text-muted-foreground'>
          {`${followingCount} new accounts followed`}
        </span>
      </div>
    </div>
  );
};

export interface GainedFollowerActivityProps {
  followerCount: number;
}

export const GainedFollowerActivity = ({ followerCount }: GainedFollowerActivityProps) => {
  return (
    <div className='flex flex-row gap-4 items-start'>
      <ActivityIcon>
        <IconUserPlus className='text-muted-foreground' size={20} />
      </ActivityIcon>
      <div className='flex flex-col'>
        <span className='text-[13px] font-medium text-muted-foreground'>
          Followers
        </span>
        <span className='text-[13px] font-light text-muted-foreground'>
          {`+${followerCount} new followers gained this month`}
        </span>
      </div>
    </div>
  );
};
