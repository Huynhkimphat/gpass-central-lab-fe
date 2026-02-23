'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

import { EAccountRole } from '../../_lib/type';
import { AvatarProfilePhoto } from './avatar-profile-photo';

const AccountTag = ({ role }: { role: EAccountRole }) => {
  const variants: Record<EAccountRole, { label: string; className: string }> = {
    [EAccountRole.ADMIN]: {
      label: 'Admin',
      className: 'bg-red-100 text-red-700 border-red-200',
    },
    [EAccountRole.USER]: {
      label: 'User',
      className: 'bg-blue-100 text-blue-700 border-blue-200',
    },
    [EAccountRole.INFLUENCER]: {
      label: 'Influencer',
      className: 'bg-purple-100 text-purple-700 border-purple-200',
    },
  };

  const config = variants[role] || variants[EAccountRole.USER];

  return (
    <Badge
      variant='outline'
      className={cn('font-semibold px-3 py-0.5 rounded-full', config.className)}
    >
      {config.label}
    </Badge>
  );
};

export interface AccountSummaryProps {
  avatarSrc: string;
  isInfluencer: boolean;
  fullName: string;
  role: EAccountRole;
  followerCount: number;
  postCount: number;
  commentCount: number;
  reachCount: number;
  shareCount: number;
}

export const AccountSummary = ({
  avatarSrc,
  isInfluencer,
  fullName,
  role,
  followerCount,
  postCount,
  commentCount,
  reachCount,
  shareCount,
}: AccountSummaryProps) => {
  return (
    <section className='flex flex-row gap-8 p-8 items-center bg-white rounded-[20px] border border-border shadow-sm mb-6'>
      <AvatarProfilePhoto size='lg' src={avatarSrc} hasVerifiedTick={isInfluencer} />
      <div className='flex-1 flex flex-row gap-5 items-center'>
        <div className='flex-1 flex flex-col gap-2'>
          <h2 className='text-xl font-bold text-foreground'>{fullName || '--'}</h2>
          <div className='flex'>
            <AccountTag role={role} />
          </div>
          <div className='mt-3 text-sm font-light text-muted-foreground'>
            <span>{followerCount?.toLocaleString() || '0'} Followers</span>
            <span className='mx-2'>•</span>
            <span>{postCount?.toLocaleString() || '0'} Posts</span>
            <span className='mx-2'>•</span>
            <span>{commentCount?.toLocaleString() || '0'} Comments</span>
            <span className='mx-2'>•</span>
            <span>{reachCount?.toLocaleString() || '0'} Reaches</span>
            <span className='mx-2'>•</span>
            <span>{shareCount?.toLocaleString() || '0'} Shares</span>
          </div>
        </div>
      </div>
    </section>
  );
};
