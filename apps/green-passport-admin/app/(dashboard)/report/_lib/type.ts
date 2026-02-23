
import { PageProps } from '@/types/common';

export enum ReportStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  REJECTED = 'Rejected'
}

export enum ReportType {
  POST = 'Post',
  COMMENT = 'Comment',
  REPLY = 'Reply'
}

export enum ReportReason {
  SCAM = 'Scam or fraud',
  MISLEADING = 'Misleading or False information',
  IRRELEVANT = 'Content is not relevant',
  ADULT_VIOLENT = 'Adult or violent content',
  RESTRICTED = 'Selling or promoting restricted items',
  SPAM = 'Spam',
  OTHER = 'Other'
}

export interface ReportAuthor {
  id: string;
  fullName: string;
  avatarUrl?: string;
}

export interface ReportAction {
  action: 'Approve' | 'Reject';
  by: string;
  on: string;
}

export interface ReportData {
  id: string;
  time: string;
  submittedBy: ReportAuthor;
  type: ReportType;
  reason: ReportReason | string;
  status: ReportStatus;
  postId: string;
  targetId: string;
  reportAuthor?: ReportAuthor;
  actionTaken?: ReportAction;
}

export interface ReportPageProps extends PageProps<'/report'> {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export interface ReportDetailPageProps extends PageProps<'/report/[id]'> {
  params: Promise<{ id: string }>;
}
