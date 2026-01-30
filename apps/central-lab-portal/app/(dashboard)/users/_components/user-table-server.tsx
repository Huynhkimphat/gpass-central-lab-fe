import { getUserList } from '../_lib/queries';
import type { UserListParams } from '../_lib/type';
import { UserTable } from './user-table';

interface UserTableServerProps {
  query: Partial<UserListParams>;
}

export async function UserTableServer({ query }: UserTableServerProps) {
  const data = await getUserList(query);

  return (
    <UserTable
      data={data.data ?? []}
      total={data.pagination?.total}
      page={data.pagination?.page}
      pageSize={data.pagination?.pageSize}
    />
  );
}

/**
 * Skeleton for table loading state
 */
export function UserTableSkeleton() {
  return (
    <div className='border rounded-lg p-4'>
      <div className='space-y-3'>
        {[...Array(5)].map((_, i) => (
          <div key={i} className='flex items-center gap-4'>
            <div className='h-10 w-10 bg-muted animate-pulse rounded-full' />
            <div className='flex-1 space-y-2'>
              <div className='h-4 w-32 bg-muted animate-pulse rounded' />
              <div className='h-3 w-48 bg-muted animate-pulse rounded' />
            </div>
            <div className='h-6 w-20 bg-muted animate-pulse rounded' />
          </div>
        ))}
      </div>
    </div>
  );
}
