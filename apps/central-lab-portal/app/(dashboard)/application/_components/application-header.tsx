import { HeaderActions } from '@/components/layout/header-actions';
import PageHeaderText from '@/components/layout/page-header-text';

import { ApplicationRefreshButton } from './application-filters';

export default async function ApplicationHeader() {
  return (
    <div className='inline-flex items-center gap-4'>
      <PageHeaderText
        title='Application Management'
        description='Manage form submit and upload exists documentation'
      />
      <HeaderActions>
        <div className='ml-auto'>
          <ApplicationRefreshButton />
        </div>
      </HeaderActions>
    </div>
  );
}
