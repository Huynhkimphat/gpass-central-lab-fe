'use server';

import { revalidateTag } from 'next/cache';

import { getConfig } from '@/lib/config';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

import { ApplicationStatus } from '../../_lib/type';
import {
  APPLICATION_DETAIL_CACHE_TAG,
  COMMENT_CACHE_TAG,
  DOCUMENT_REVIEW_CACHE_TAG,
} from './config';
import {
  Comment,
  CommentApiItem,
  CreateCommentApiResponse,
  CreateCommentPayload,
  UploadFileApiResponse,
} from './type';

/**
 * Transform API comment item to UI comment format
 */
function transformComment(item: CommentApiItem, assetDomain: string): Comment {
  return {
    id: item.id,
    applicationId: item.applicationId,
    userId: item.createdBy,
    // TODO: Replace with actual user name when user info is available
    userName: 'User',
    content: item.content,
    attachments: item?.files?.map((file) => ({
      id: file.fileId,
      fileName: file.filenameDownload,
      fileUrl: `${assetDomain}/${file.filenameDisk}`,
      fileType: file.type,
    })),
    createdAt: item.createdAt,
  };
}

/**
 * Revalidate application detail cache
 */
export async function revalidateApplicationDetailById(id: string) {
  revalidateTag(`${APPLICATION_DETAIL_CACHE_TAG}-${id}`, { expire: 0 });
}

/**
 * Create a new comment
 */
export async function createComment(payload: CreateCommentPayload) {
  const ctx = await getCookieContext();
  const config = await getConfig();
  const url = apiCentralLab('/test-comment', 'v1');

  const response = await fetchApi<CreateCommentApiResponse>(url, {
    method: 'POST',
    body: payload,
    accessToken: ctx?.accessToken,
    logLabel: 'CreateComment',
  });

  if (!response) {
    throw new Error('Failed to create comment');
  }

  // Revalidate the comments cache for this application
  revalidateTag(`${COMMENT_CACHE_TAG}-${payload.applicationId}`, {
    expire: 0,
  });

  return {
    ...response,
    data: transformComment(response.data, config.assetDomain),
  };
}

/**
 * Revalidate comments cache for an application
 */
export async function revalidateComments(applicationId: string) {
  revalidateTag(`${COMMENT_CACHE_TAG}-${applicationId}`, { expire: 0 });
}

/**
 * Upload a file for comment attachment
 * @param formData - FormData containing the file
 * @returns The uploaded file ID
 */
export async function uploadCommentFile(formData: FormData): Promise<string> {
  const config = await getConfig();
  const url = `${config.uploadFileUrl}/files`;
  const ctx = await getCookieContext();

  const response = await fetchApi<UploadFileApiResponse>(url, {
    method: 'POST',
    body: formData,
    accessToken: ctx?.accessToken, // TODO: update real token instead dummy token
    transformRequest: false,
    logLabel: 'UploadCommentFile',
  });

  if (!response.data?.id) {
    throw new Error('Failed to get file ID from upload response');
  }

  return response.data.id;
}

/**
 * Submit test result with attached documents
 * @param applicationId - The application ID to submit result for
 * @param fileIds - Array of uploaded file IDs (PDF)
 * @param note - Optional submission note
 */
export async function submitTestResult(
  applicationId: string,
  fileIds: string[],
  note?: string
) {
  const ctx = await getCookieContext();
  const url = apiCentralLab(`/applications/${applicationId}/submit`, 'v1');

  const response = await fetchApi(url, {
    method: 'PATCH',
    body: { files: fileIds, note },
    accessToken: ctx?.accessToken,
    logLabel: 'SubmitTestResult',
  });

  if (!response) {
    throw new Error('Failed to submit test result');
  }

  // Revalidate caches
  revalidateTag(`${DOCUMENT_REVIEW_CACHE_TAG}-${applicationId}`, { expire: 0 });
  revalidateTag(`${APPLICATION_DETAIL_CACHE_TAG}-${applicationId}`, { expire: 0 });

  return response;
}

/**
 * Approve a test result document
 * @param applicationId - The test result ID to approve
 * @param note - Optional approval note
 */
export async function approveTestResult(applicationId: string, note?: string) {
  const ctx = await getCookieContext();
  const url = apiCentralLab(`/applications/${applicationId}/accept`, 'v1');

  const response = await fetchApi(url, {
    method: 'PATCH',
    body: { note },
    accessToken: ctx?.accessToken,
    logLabel: 'ApproveTestResult',
  });

  if (!response) {
    throw new Error('Failed to approve test result');
  }

  // Revalidate caches
  revalidateTag(`${DOCUMENT_REVIEW_CACHE_TAG}-${applicationId}`, { expire: 0 });
  revalidateTag(`${APPLICATION_DETAIL_CACHE_TAG}-${applicationId}`, { expire: 0 });

  return response;
}

/**
 * Reject a test result document
 * @param applicationId - The test result ID to reject
 * @param reason - Required rejection reason
 * @param fileIds - Optional array of uploaded file IDs
 */
export async function rejectTestResult(applicationId: string, reason: string) {
  const ctx = await getCookieContext();
  const url = apiCentralLab(`/applications/${applicationId}/reject`, 'v1');

  const response = await fetchApi(url, {
    method: 'PATCH',
    body: { reason },
    accessToken: ctx?.accessToken,
    logLabel: 'RejectTestResult',
  });

  if (!response) {
    throw new Error('Failed to reject test result');
  }

  // Revalidate caches
  revalidateTag(`${DOCUMENT_REVIEW_CACHE_TAG}-${applicationId}`, { expire: 0 });
  revalidateTag(`${APPLICATION_DETAIL_CACHE_TAG}-${applicationId}`, { expire: 0 });

  return response;
}

/**
 * Request a re-test for a test result
 * @param applicationId - The test result ID to request re-test
 * @param reason - Required reason for re-test request
 */
export async function requestRetest(applicationId: string, reason: string) {
  const ctx = await getCookieContext();
  const url = apiCentralLab(`/applications/${applicationId}/retest`, 'v1');

  const response = await fetchApi(url, {
    method: 'PATCH',
    body: { reason },
    accessToken: ctx?.accessToken,
    logLabel: 'RequestRetest',
  });

  if (!response) {
    throw new Error('Failed to request re-test');
  }

  // Revalidate caches
  revalidateTag(`${DOCUMENT_REVIEW_CACHE_TAG}-${applicationId}`, { expire: 0 });
  revalidateTag(`${APPLICATION_DETAIL_CACHE_TAG}-${applicationId}`, { expire: 0 });

  return response;
}

/**
 * Update application status (generic)
 * @param applicationId - The application ID to update status
 * @param status - The new application status
 */
export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus
) {
  const ctx = await getCookieContext();
  const url = apiCentralLab(`/applications/${applicationId}`, 'v1');

  const response = await fetchApi(url, {
    method: 'PATCH',
    body: { status },
    accessToken: ctx?.accessToken,
    logLabel: 'UpdateApplicationStatus',
  });

  if (!response) {
    throw new Error(`Failed to update application status to ${status}`);
  }

  // Revalidate caches
  revalidateTag(`${APPLICATION_DETAIL_CACHE_TAG}-${applicationId}`, { expire: 0 });

  return response;
}

/**
 * Update application payment status
 * @param applicationId - The application ID to update status
 * @param status - The new application status
 */
export async function updatePaymentStatus(
  applicationId: string,
  status: ApplicationStatus.NEW | ApplicationStatus.PAYMENT_REJECTED
) {
  return updateApplicationStatus(applicationId, status);
}
