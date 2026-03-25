'use client';

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { formatDistanceToNow } from 'date-fns';
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  FileText,
  Info,
  Loader2,
  Package,
  UserPlus,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Skeleton } from '@/components/ui/skeleton';
import { useNavigation } from '@/hooks/use-navigation';
import { cn } from '@/lib/utils';

import {
  fetchNotificationsServerAction,
  fetchUnreadCountServerAction,
  markAllAsReadServerAction,
  markAsReadServerAction,
} from '@/features/notifications/actions';
import type { NotificationType } from '@/features/notifications/types';


// Icon mapping for notification types
const notificationIcons: Record<NotificationType, React.ElementType> = {
  success: CheckCircle2,
  warning: AlertTriangle,
  info: Info,
  user: UserPlus,
  document: FileText,
  shipment: Package,
};

// Color mapping for notification types
const notificationColors: Record<NotificationType, string> = {
  success: 'text-green-600 dark:text-green-400',
  warning: 'text-amber-600 dark:text-amber-400',
  info: 'text-blue-600 dark:text-blue-400',
  user: 'text-purple-600 dark:text-purple-400',
  document: 'text-indigo-600 dark:text-indigo-400',
  shipment: 'text-cyan-600 dark:text-cyan-400',
};

export function Notifications() {
  const { navigate } = useNavigation();
  const queryClient = useQueryClient();

  const [isOpen, setIsOpen] = useState(false);

  const { data: serverUnreadCount = 0 } = useQuery({
    queryKey: ['notifications', 'unread-count'],
    queryFn: fetchUnreadCountServerAction,
    staleTime: 10 * 60 * 1000,
  });

  const { 
    data: notificationPages,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading
  } = useInfiniteQuery({
    queryKey: ['notifications', 'list'],
    queryFn: ({ pageParam }) => fetchNotificationsServerAction(pageParam as string | undefined),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
    enabled: isOpen,
    refetchOnWindowFocus: false,
    staleTime: 10 * 60 * 1000,
  });

  const notifications = notificationPages?.pages.flatMap((page) => page.items) || [];

  // Use local state count if we have data, fallback to initial server count for the badge
  const unreadCount = serverUnreadCount;

  const markAsReadMutation = useMutation({
    mutationFn: (id: string) => markAsReadServerAction(id),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['notifications', 'unread-count'] });
    },
  });

    const markAllAsReadMutation = useMutation({
    mutationFn: () => markAllAsReadServerAction(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['notifications', 'unread-count'] });
    },
  });

  const markAsRead = (id: string) => {
    markAsReadMutation.mutate(id);
  };

  const markAllAsRead = () => {
    markAllAsReadMutation.mutate();
  };

  const navigateToApplicationDetail = (applicationId: string) => {
    setIsOpen(false);
    navigate(`/application/${applicationId}`);
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger
        render={<Button variant='ghost' size='icon' className='relative' />}
      >
        <Bell className='size-4' />
        {unreadCount > 0 && (
          <span className='absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground'>
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
        <span className='sr-only'>Notifications</span>
      </PopoverTrigger>
      <PopoverContent className='w-[380px] border p-0' align='end'>
        <div className='flex items-center justify-between border-b px-4 py-3'>
          <h3 className='font-semibold text-base'>Notifications</h3>
            <Button
              variant='ghost'
              size='sm'
              className='h-auto p-0 text-sm text-muted-foreground hover:text-foreground'
              onClick={markAllAsRead}
            >
              Mark all as read
            </Button>
        </div>
        <div 
          className='max-h-[400px] overflow-y-auto'
          onScroll={(e) => {
            const target = e.currentTarget;
            if (
              target.scrollHeight - target.scrollTop <= target.clientHeight + 50 &&
              hasNextPage &&
              !isFetchingNextPage
            ) {
              fetchNextPage();
            }
          }}
        >
          {isLoading ? (
            <div className='divide-y'>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className='w-full px-4 py-3 flex gap-3'>
                  <Skeleton className='mt-0.5 h-5 w-5 rounded-full shrink-0' />
                  <div className='flex-1 space-y-2 py-1 min-w-0'>
                    <Skeleton className='h-4 w-3/4' />
                    <div className='space-y-1.5'>
                      <Skeleton className='h-3 w-full' />
                      <Skeleton className='h-3 w-4/5' />
                    </div>
                    <Skeleton className='h-3 w-1/2' />
                  </div>
                </div>
              ))}
            </div>
          ) : notifications.length === 0 ? (
            <div className='flex flex-col items-center justify-center py-8 text-center'>
              <Bell className='h-12 w-12 text-muted-foreground/50 mb-2' />
              <p className='text-base text-muted-foreground'>No notifications yet</p>
            </div>
          ) : (
            <div className='divide-y'>
              {notifications.map((notification) => {
                const Icon = notificationIcons[notification.type];
                const iconColor = notificationColors[notification.type];

                return (
                  <button
                    key={notification.id}
                    onClick={() => {
                      navigateToApplicationDetail(notification.applicationId)
                      markAsRead(notification.id);
                    }}
                    className={cn(
                      'w-full px-4 py-3 text-left cursor-pointer transition-colors hover:bg-muted/50',
                      !notification.isRead && 'bg-muted/30'
                    )}
                  >
                    <div className='flex gap-3'>
                      <div className={cn('mt-0.5 shrink-0', iconColor)}>
                        <Icon className='h-5 w-5' />
                      </div>
                      <div className='flex-1 space-y-1 min-w-0'>
                        <p
                          className={cn(
                            'text-base leading-tight',
                            !notification.isRead && 'font-semibold'
                          )}
                        >
                          {notification.title}
                        </p>
                        <p className='text-sm text-muted-foreground leading-tight line-clamp-2'>
                          {notification.description}
                        </p>
                        <p className='text-sm text-muted-foreground/80 leading-tight'>
                          {formatDistanceToNow(new Date(notification.timestamp), {
                            addSuffix: true,
                          })}{' '}
                          • {notification.userName}
                        </p>
                      </div>
                      {!notification.isRead && (
                        <div className='shrink-0 mt-1'>
                          <div className='h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-500' />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
              {isFetchingNextPage && (
                <div className='flex items-center justify-center p-4 text-xs text-muted-foreground'>
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                  ...
                </div>
              )}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
