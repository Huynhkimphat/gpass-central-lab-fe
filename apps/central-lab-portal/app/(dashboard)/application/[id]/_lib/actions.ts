'use server';

import { revalidateTag } from 'next/cache';

import { getConfig } from '@/lib/config';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

import { APPLICATION_DETAIL_CACHE_TAG, COMMENT_CACHE_TAG } from './config';
import type {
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
  const config = getConfig();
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
  const config = getConfig();
  const url = `${config.publicDomain}/files`;

  const response = await fetchApi<UploadFileApiResponse>(url, {
    method: 'POST',
    body: formData,
    accessToken: config.token, // TODO: update real token instead dummy token
    transformRequest: false,
    logLabel: 'UploadCommentFile',
  });

  if (!response.data?.id) {
    throw new Error('Failed to get file ID from upload response');
  }

  return response.data.id;
}
