import { HeaderActions } from '@/components/layout/header-actions';
import PageHeaderText from '@/components/layout/page-header-text';

import { AccountRefreshButton } from './account-refresh-button';

export default async function AccountHeader() {
  return (
    <div className='inline-flex items-center gap-4'>
      <PageHeaderText
        title='Account Management'
        description='Manage form submit and upload exists documentation'
      />
      <HeaderActions>
        <div className='ml-auto'>
          <AccountRefreshButton />
        </div>
      </HeaderActions>
    </div>
  );
}
