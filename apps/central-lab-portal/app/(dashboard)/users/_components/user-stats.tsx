import { UserCheck, UserPlus, Users, Users2 } from 'lucide-react';

import { getUserStats } from '@/app/actions/users';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export async function UserStats() {
  const stats = await getUserStats();

  if (!stats) {
    return null;
  }

  return (
    <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
      <Card size='sm'>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-lg font-medium'>Total Users</CardTitle>
          <Users className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='text-2xl font-bold'>{stats.total}</div>
          <p className='text-xs text-muted-foreground'>All registered users</p>
        </CardContent>
      </Card>

      <Card size='sm'>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-lg font-medium'>Active Users</CardTitle>
          <UserCheck className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='text-2xl font-bold'>{stats.active}</div>
          <p className='text-xs text-muted-foreground'>
            {stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}% of
            total
          </p>
        </CardContent>
      </Card>

      <Card size='sm'>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-lg font-medium'>Pending Invites</CardTitle>
          <UserPlus className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='text-2xl font-bold'>{stats.pending}</div>
          <p className='text-xs text-muted-foreground'>Awaiting activation</p>
        </CardContent>
      </Card>

      <Card size='sm'>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-lg font-medium'>By Role</CardTitle>
          <Users2 className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='space-y-1'>
            {stats.byRole.slice(0, 3).map((role) => (
              <div key={role.role} className='flex items-center justify-between text-sm'>
                <span className='text-muted-foreground capitalize'>{role.role}</span>
                <span className='font-medium'>{role.count}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function UserStatsSkeleton() {
  return (
    <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
      {[...Array(4)].map((_, i) => (
        <Card key={i}>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <div className='h-4 w-24 bg-muted animate-pulse rounded' />
            <div className='h-4 w-4 bg-muted animate-pulse rounded' />
          </CardHeader>
          <CardContent>
            <div className='h-8 w-16 bg-muted animate-pulse rounded mb-2' />
            <div className='h-3 w-32 bg-muted animate-pulse rounded' />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
