'use client';

import { format, Locale } from 'date-fns';
import { useState } from 'react';
import { AccountIdentityData, EAccountRole, ProvinceData } from '../../_lib/type';
import { AccountSummary } from './account-summary';
import { PublicDetailSection } from './public-detail-section';
import { ActivitiesSection } from './activities-section';
import { ActivityGroupedByMonthProps } from './activity-grouped-by-month';
import { GroupsSection } from './groups-section';
import { GroupItemProps } from './group-item';
import { AccountFormDialog } from './account-form-dialog';
import { AccountHeader } from './account-header';

interface AccountDetailClientProps {
  account: AccountIdentityData;
  provinces: ProvinceData[];
}

export function AccountDetailClient({ account: initialAccount, provinces }: AccountDetailClientProps) {
  const [account, setAccount] = useState(initialAccount);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const avatarUrl = account.avatar?.host && account.avatar?.path
    ? `${account.avatar.host}/${account.avatar.path}`
    : '';

  const selectedProvince = provinces.find(p => p.provinceCode === account.province)?.label.en ?? '--';

  const accountSummaryData = {
    avatarSrc: avatarUrl,
    isInfluencer: account.isKol,
    fullName: account.enFullName || account.thFullName || account.nickname || '--',
    role: account.isKol ? EAccountRole.INFLUENCER : EAccountRole.USER,
    followerCount: account.followerCount || 0,
    postCount: 0,
    commentCount: 0,
    reachCount: 0,
    shareCount: 0,
  };

  const formatDate = (unix: number) => {
    if (!unix) return '--';
    try {
      return format(new Date(unix * 1000), 'dd MMM yyyy, hh:mm a');
    } catch (e) {
      return '--';
    }
  };

  const publicDetails = {
    nickname: account.nickname || '--',
    thFullName: account.thFullName || '--',
    enFullName: account.enFullName || '--',
    email: account.username || '--', // Using username as email if appropriate, or mapping username
    lastLogin: formatDate(account.lastActiveAt),
    loginMethod: account.phone ? 'Phone' : '--',
    loginCredential: account.phone || '--',
    farmName: '--', // Not provided in API
    farmAddress: '--', // Using province as a proxy for address for now
    province: selectedProvince,
    experience: account.experience || '--',
  };

  const groups: GroupItemProps[] = []; // Default to empty as groups are not in the snippet

  const activities: ActivityGroupedByMonthProps[] = []; // Default to empty

  const handleUpdateAccount = (updatedData: Partial<AccountIdentityData>) => {
    setAccount(prev => ({
      ...prev,
      ...updatedData
    }));
  };

  return (
    <div className='flex flex-col gap-6 pb-8 space-y-6 max-w-[1440px] w-full mx-auto'>
      <AccountHeader
        account={account}
        onEdit={() => setIsEditOpen(true)}
      />

      <AccountSummary
        {...accountSummaryData}
      />

      <div className='grid grid-cols-12 gap-6'>
        {/* Left Column */}
        <div className='col-span-12 lg:col-span-8 flex flex-col gap-6'>
          <PublicDetailSection {...publicDetails} />
          <ActivitiesSection activities={activities} />
        </div>

        {/* Right Column */}
        <div className='col-span-12 lg:col-span-4 flex flex-col gap-6'>
          <GroupsSection groups={groups} />
        </div>
      </div>

      <AccountFormDialog
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        account={account}
        onSuccess={handleUpdateAccount}
      />
    </div>
  );
}
