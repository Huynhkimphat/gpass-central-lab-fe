export type NotificationType =
  | 'success'
  | 'warning'
  | 'info'
  | 'user'
  | 'document'
  | 'shipment';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string | Date;
  userName: string;
  isRead: boolean;
  applicationId: string;
}

export interface ApiNotificationItem {
  id: string;
  type: string;
  entityType: string;
  entityId: string;
  title: string;
  body: string;
  metadata: Record<string, unknown>;
  targetType: string;
  createdAt: string;
  isRead: boolean;
}

export interface ApiNotificationResponse {
  items: ApiNotificationItem[];
  nextCursor: string;
  hasMore: boolean;
}

export interface FetchNotificationsResponse {
  items: AppNotification[];
  nextCursor: string;
  hasMore: boolean;
}
