import { notFound } from 'next/navigation';
import { Suspense } from 'react';


import { getAccountIdentity, getProvinceList } from '../_lib/queries';
import { AccountDetailPageProps } from '../_lib/type';
import { AccountDetailClient } from './_components/account-detail-client';

export default async function AccountDetailPage({ params }: AccountDetailPageProps) {
  const { id } = await params;
  const account = await getAccountIdentity(id);
  const provinces = await getProvinceList();


  if (!account) {
    notFound();
  }

  return (
    <div className="p-8">
      <Suspense fallback={<div>Loading...</div>}>
        <AccountDetailClient account={account} provinces={provinces} />
      </Suspense>
    </div>
  );
}
