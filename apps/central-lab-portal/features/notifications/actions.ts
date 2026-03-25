'use server';

import { apiCentralLab } from '@/utils/api.config';
import { get, getCookieContext, patch } from '@/utils/fetch-api';

import {
  ApiNotificationResponse,
  FetchNotificationsResponse,
  NotificationType,
} from './types';

/**
 * Fetch notifications for the current user using cookies
 * This function acts as a server action and is designed to bridge
 * the client-side react-query fetching with the secure server-side fetching.
 */
export async function fetchNotificationsServerAction(
  cursor?: string,
  limit: number = 6
): Promise<FetchNotificationsResponse> {
  try {
    const ctx = await getCookieContext();

    const basePath = cursor
      ? `notifications?cursor=${cursor}&limit=${limit}`
      : `notifications?limit=${limit}`;
    const url = apiCentralLab(basePath, 'v1');

    const response = await get<
      ApiNotificationResponse | { data: ApiNotificationResponse }
    >(url, {
      ...ctx,
      logLabel: 'FetchNotifications',
    });

    // Some APIs wrap the response in a { data: { ... } } object, check both locations safely
    const responseData =
      'data' in response && response.data?.items
        ? response.data
        : (response as ApiNotificationResponse);
    const items = responseData?.items || [];

    const mappedItems = items.map((item) => {
      let mappedType: NotificationType = 'info';
      if (item.type === 'invoice_submitted') mappedType = 'document';

      return {
        id: item.id,
        type: mappedType,
        title: item.title,
        description: item.body,
        timestamp: item.createdAt,
        userName: 'System',
        isRead: item.isRead,
        applicationId: item.metadata.applicationId as string,
      };
    });

    return {
      items: mappedItems,
      nextCursor: responseData?.nextCursor || '',
      hasMore: responseData?.hasMore || false,
    };
  } catch (error) {
    console.error('Failed to fetch notifications:', error);
    return {
      items: [],
      nextCursor: '',
      hasMore: false,
    };
  }
}

/**
 * Fetch the unread notifications count for the current user
 */
export async function fetchUnreadCountServerAction(): Promise<number> {
  try {
    const ctx = await getCookieContext();
    const url = apiCentralLab('notifications/unread-count', 'v1');

    const response = await get<{ data: { count: number } }>(url, {
      ...ctx,
      logLabel: 'FetchNotificationUnreadCount',
    });

    // Handle standard generic wrappers
    let count: number | unknown = response;

    if (typeof response === 'object' && response !== null) {
      count = response.data?.count ?? 0;
    }

    return typeof count === 'number' ? count : Number(count) || 0;
  } catch (error) {
    console.error('Failed to fetch unread count:', error);
    return 0;
  }
}

/**
 * Mark a notification as read
 */
export async function markAsReadServerAction(id: string): Promise<boolean> {
  try {
    const ctx = await getCookieContext();
    const url = apiCentralLab(`notifications/${id}/read`, 'v1');

    await patch<{ message: string; msg_code: string }>(
      url,
      {},
      {
        ...ctx,
        logLabel: 'FetchNotifications',
      }
    );

    return true;

    return true;
  } catch (error) {
    console.error(`Failed to mark notification ${id} as read:`, error);
    return false;
  }
}

/**
 * Mark a notification as read
 */
export async function markAllAsReadServerAction(): Promise<boolean> {
  try {
    const ctx = await getCookieContext();
    const url = apiCentralLab(`notifications/read-all`, 'v1');

    await patch<{ message: string; msg_code: string }>(
      url,
      {},
      {
        ...ctx,
        logLabel: 'markAllAsReadServerAction',
      }
    );

    return true;
  } catch (error) {
    console.error(`Failed to mark all notification`, error);
    return false;
  }
}
