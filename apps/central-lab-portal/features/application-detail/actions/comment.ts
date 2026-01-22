'use server';

import { cacheLife, revalidateTag } from 'next/cache';

import { getConfig } from '@/lib/config';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

import { COMMENT_CACHE_TAG } from '../config';
import type {
  Comment,
  CommentApiItem,
  CommentsApiResponse,
  CreateCommentApiResponse,
  CreateCommentPayload,
  UploadFileApiResponse,
} from '../types/comment';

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
 * Get comments for an application
 */
export async function getComments(applicationId: string) {
  return getCommentsCached(applicationId);
}

async function getCommentsCached(applicationId: string) {
  'use cache';
  cacheLife('minutes');

  const config = getConfig();
  const url = apiCentralLab(`/test-comment/${applicationId}`, 'v1');

  const response = await fetchApi<CommentsApiResponse>(url, {
    method: 'GET',
    cacheTags: [`${COMMENT_CACHE_TAG}-${applicationId}`],
    logLabel: 'CommentList',
  });

  if (!response) {
    throw new Error('Failed to fetch comments');
  }

  return {
    ...response,
    data: response.data?.map((item) => transformComment(item, config.assetDomain)),
  };
}

/**
 * Create a new comment
 */
export async function createComment(payload: CreateCommentPayload) {
  // const ctx = await getCookieContext();
  const config = getConfig();
  const url = apiCentralLab('/test-comment', 'v1');

  const response = await fetchApi<CreateCommentApiResponse>(url, {
    // ...ctx,
    method: 'POST',
    body: payload,
    logLabel: 'CreateComment',
  });

  console.log('createComment', payload);
  console.log('reponse', response);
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
  'use server';
  revalidateTag(`${COMMENT_CACHE_TAG}-${applicationId}`, { expire: 0 });
}

/**
 * Upload a file for comment attachment
 * @param formData - FormData containing the file
 * @returns The uploaded file ID
 */
export async function uploadCommentFile(formData: FormData): Promise<string> {
  // const ctx = await getCookieContext();
  const config = getConfig();
  // const url = `${config.assetDomain}/files`;

  const url = `https://dt-dev.vnsilicon.cloud/api/s3-proxy/files`;

  console.log('formData', formData);
  // custom
  const response = await fetchApi<UploadFileApiResponse>(url, {
    // ...ctx,
    method: 'POST',
    body: formData,
    accessToken: config.token,
    transformRequest: false, // Don't transform FormData
    logLabel: 'UploadCommentFile',
  });

  console.log('response', response);
  if (!response.data?.id) {
    throw new Error('Failed to get file ID from upload response');
  }

  return response.data.id;
}
