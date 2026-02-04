import { getCurrentUserOrNull } from '@/utils/api.server';

import { ApplicationRefreshButton } from './application-filters';

export default async function ApplicationHeader() {
  const user = await getCurrentUserOrNull();

  return (
    <div className='inline-flex items-center gap-4'>
      <h1 className='text-lg'>Good morning, {user?.data?.email || 'Admin users'}</h1>

      <div className='ml-auto'>
        <ApplicationRefreshButton />
      </div>
    </div>
  );
}
