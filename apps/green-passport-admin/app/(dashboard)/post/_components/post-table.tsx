'use client';

import { useMemo, useState } from 'react';

import { SortingState } from '@tanstack/react-table';
import { endOfDay, isWithinInterval, startOfDay } from 'date-fns';
import { toast } from 'sonner';

import { PostFormDialog } from '@/app/(dashboard)/post/_components/post-form-dialog';
import { DataTable } from '@/components/data-table/data-table';
import { useNavigation } from '@/hooks/use-navigation';

import { usePostColumns } from '../_hooks/use-post-columns';
import { usePostFilter } from '../_hooks/use-post-filter';
import { usePostStore } from '../_lib/store';
import { PostData, PostStatus } from '../_lib/type';

export function PostTable() {
  const { posts, updatePost, deletePost, isLoading } = usePostStore();
  const { filters } = usePostFilter();
  const { navigate } = useNavigation();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<PostData | null>(null);
  const [sorting, setSorting] = useState<SortingState>([{ id: 'createdAt', desc: true }]);

  // Apply filters and pagination locally
  const filteredAndSortedData = useMemo(() => {
    let result = [...posts];

    // Filter by Post ID
    if (filters.postId) {
      const pid = filters.postId.toLowerCase();
      result = result.filter((p) => p.id.toLowerCase().includes(pid));
    }

    // Filter by Author
    if (filters.createdBy) {
      const author = filters.createdBy.toLowerCase();
      result = result.filter((p) => p.author.fullName.toLowerCase().includes(author));
    }

    // Filter by status
    if (filters.status && filters.status !== 'all') {
      result = result.filter(
        (p) => p.status === (filters.status === 'visible' ? 'active' : filters.status)
      );
    }

    // Filter by date range
    if (filters.createFrom || filters.createTo) {
      const start = filters.createFrom ? startOfDay(new Date(filters.createFrom)) : null;
      const end = filters.createTo ? endOfDay(new Date(filters.createTo)) : null;

      result = result.filter((p) => {
        const date = new Date(p.createdAt);
        if (start && end) {
          return isWithinInterval(date, { start, end });
        }
        if (start) return date >= start;
        if (end) return date <= end;
        return true;
      });
    }

    // Apply sorting
    if (sorting.length > 0) {
      const sort = sorting[0];
      const field = sort.id as keyof PostData;
      result.sort((a, b) => {
        let aVal = a[field];
        let bVal = b[field];

        if (field === 'location') {
          aVal = (a.location as any).name;
          bVal = (b.location as any).name;
        } else if (field === 'author') {
          aVal = a.author.fullName;
          bVal = b.author.fullName;
        }

        if (aVal === undefined || bVal === undefined) return 0;

        let comparison = 0;
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          comparison = aVal.localeCompare(bVal);
        } else if (typeof aVal === 'number' && typeof bVal === 'number') {
          comparison = aVal - bVal;
        }

        return sort.desc ? -comparison : comparison;
      });
    }

    return result;
  }, [posts, filters, sorting]);

  const page = filters.page ? parseInt(filters.page, 10) : 1;
  const limit = filters.limit ? parseInt(filters.limit, 10) : 10;

  const paginatedData = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredAndSortedData.slice(start, start + limit);
  }, [filteredAndSortedData, page, limit]);

  const totalPages = Math.ceil(filteredAndSortedData.length / limit);

  const handleEdit = (post: PostData) => {
    setSelectedPost(post);
    setIsEditOpen(true);
  };

  const handleToggleStatus = (post: PostData) => {
    const newStatus =
      post.status === PostStatus.ACTIVE ? PostStatus.HIDDEN : PostStatus.ACTIVE;
    updatePost(post.id, { status: newStatus });
    toast.success(`Post ${post.id} is now ${newStatus}`);
  };

  const handleView = (post: PostData) => {
    navigate(`/post/${post.id}`);
  };

  const { columns } = usePostColumns({
    onEdit: handleEdit,
    onToggleStatus: handleToggleStatus,
    onView: handleView,
  });

  const handleRowClick = (row: PostData) => {
    navigate(`/post/${row.id}`);
  };

  const handlePaginationChange = (newPageIndex: number, newPageSize: number) => {
    const params = new URLSearchParams(window.location.search);
    params.set('page', String(newPageIndex + 1));
    params.set('limit', String(newPageSize));
    navigate(`?${params.toString()}`, { scroll: false });
  };

  if (isLoading) {
    return (
      <div className='space-y-4 flex-1'>
        <div className='h-10 w-full bg-muted animate-pulse rounded-xl' />
        <div className='space-y-2'>
          {[...Array(5)].map((_, i) => (
            <div key={i} className='h-12 w-full bg-muted rounded-xl animate-pulse' />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <DataTable
        columns={columns}
        data={paginatedData}
        serverSide
        onRowClick={handleRowClick}
        pagination={{
          pageIndex: page - 1,
          pageSize: limit,
          pageCount: totalPages,
        }}
        onPaginationChange={handlePaginationChange}
        onSortingChange={setSorting}
      />

      <PostFormDialog
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        post={selectedPost || undefined}
        onSuccess={() => {
          toast.success(selectedPost ? 'Post updated!' : 'Post created!');
        }}
      />
    </>
  );
}
