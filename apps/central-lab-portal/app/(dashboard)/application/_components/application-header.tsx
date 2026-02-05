import { HeaderActions } from '@/components/layout/header-actions';

import { ApplicationRefreshButton } from './application-filters';

export default async function ApplicationHeader() {
  return (
    <div className='inline-flex items-center gap-4'>
      <HeaderActions>
        <div className='ml-auto'>
          <ApplicationRefreshButton />
        </div>
      </HeaderActions>
    </div>
  );
}
