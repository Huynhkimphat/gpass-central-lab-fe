'use client';

import { useState } from 'react';

import { Plus } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';

import { GroupStoreProvider } from '../group/_lib/store';
import { PostFilters } from './_components/post-filters';
import { PostFormDialog } from './_components/post-form-dialog';
import { PostTable } from './_components/post-table';
import { PostStoreProvider, usePostStore } from './_lib/store';

export default function PostPage() {
  return <PostPageContent />;
}

function PostPageContent() {
  const { posts } = usePostStore();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <div className='flex flex-col gap-6 p-6 h-full'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight flex items-center gap-2'>
            Post Management
            <span className='text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full'>
              {posts.length} Total
            </span>
          </h1>
          <p className='text-muted-foreground text-sm'>
            Manage community posts, visibility, and engagement.
          </p>
        </div>
        <Button className='rounded-xl gap-2 h-10' onClick={() => setIsCreateOpen(true)}>
          <Plus className='size-4' />
          Create Post
        </Button>
      </div>

      <div className='bg-white rounded-[24px] border border-border shadow-sm flex flex-col min-h-0 flex-1 overflow-x-hidden overflow-y-auto'>
        <div className='p-4 border-b bg-muted/5'>
          <PostFilters />
        </div>
        <div className='flex flex-col flex-1 overflow-x-hidden overflow-y-auto p-4'>
          <PostTable />
        </div>
      </div>

      <PostFormDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onSuccess={() => toast.success('Post created manually!')}
      />
    </div>
  );
}
