'use client';

import { useState } from 'react';
import { HeaderActions } from '@/components/layout/header-actions';
import PageHeaderText from '@/components/layout/page-header-text';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GroupFormDialog } from './group-form-dialog';
import { toast } from 'sonner';

export default function GroupHeader() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <div className='inline-flex items-center gap-4'>
      <PageHeaderText
        title='Group Management'
        description='Manage and monitor community groups'
      />
      <HeaderActions>
        <div className='ml-auto'>
          <Button
            className='rounded-xl gap-2 h-9'
            onClick={() => setIsCreateOpen(true)}
          >
            <Plus className='w-4 h-4' /> Create Group
          </Button>
        </div>
      </HeaderActions>

      <GroupFormDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onSuccess={() => toast.success('Group created successfully!')}
      />
    </div>
  );
}

export function GroupHeaderSkeleton() {
  return (
    <div className='inline-flex items-center gap-4'>
      <div className='space-y-2'>
        <div className='h-8 w-48 bg-muted animate-pulse rounded-xl' />
        <div className='h-4 w-64 bg-muted animate-pulse rounded-xl' />
      </div>
    </div>
  );
}
