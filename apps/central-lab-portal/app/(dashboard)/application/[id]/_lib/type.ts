import { PaginationData } from '@/types/common';

import { ApplicationStatus } from '../../_lib/type';

// Document Review types
// export type DocumentStatus = 'pending' | 'verified' | 'rejected';
export type DocumentFileType = 'pdf' | 'image' | 'csv' | 'unknown';

// API response type for documents in application
export interface ApplicationDocument {
  fileId: string;
  filenameDownload: string;
  filenameDisk: string;
}

// UI representation of a review document
export interface ReviewDocument {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: DocumentFileType;
  status: ApplicationStatus;
  uploadedBy?: string;
  uploadedAt?: string;
  updatedAt?: string;
  fileSize?: number;
}

export interface ReviewActionPayload {
  testResultId: string;
  note?: string;
  reason?: string;
}

// API Response types (after camelCase transformation)
export interface CommentFile {
  fileId: string;
  filenameDisk: string;
  filenameDownload: string;
  type: string;
}

export interface CommentApiItem {
  id: string;
  applicationId: string;
  content: string;
  files: CommentFile[];
  user: UserComment;
  createdBy: string;
  createdAt: string;
}

export interface UserComment {
  id: string;
  name: string;
  avatar: string;
}

export interface CommentsApiResponse {
  message: string;
  msgCode: string;
  pagination: PaginationData;
  data: CommentApiItem[];
  reqId: string;
}

// Transformed types for UI
export interface Comment {
  id: string;
  applicationId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  attachments: Attachment[];
  createdAt: string;
}

export interface Attachment {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
}

export interface PendingAttachment {
  id: string;
  file: File;
  preview?: string;
}

export interface CreateCommentPayload {
  applicationId: string;
  content: string;
  media?: string[]; // file IDs from uploaded files
}

export interface CreateCommentApiResponse {
  message: string;
  msgCode: string;
  data: CommentApiItem;
  reqId: string;
}

// File upload response from /s3-proxy/files
export interface UploadFileData {
  id: string;
  filenameDisk: string;
  filenameDownload: string;
  filesize: string;
  type: string;
  title: string;
  width?: number;
  height?: number;
  storage: string;
  uploadedBy: string;
  uploadedOn: string;
  createdOn: string;
  modifiedOn: string;
}

export interface UploadFileApiResponse {
  message: string;
  msgCode: string;
  data: UploadFileData;
  reqId: string;
}
