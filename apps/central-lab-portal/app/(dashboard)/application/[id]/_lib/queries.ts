import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { ApplicationDetailResponse } from '@/app/(form)/application/new/_lib/type';
import { getConfig } from '@/lib/config';
import { apiCentralLab } from '@/utils/api.config';
import { CookieContext, fetchApi, getCookieContext } from '@/utils/fetch-api';

import { APPLICATION_DETAIL_CACHE_TAG, COMMENT_CACHE_TAG } from './config';
import type { Comment, CommentApiItem, CommentsApiResponse } from './type';

/**
 * Get single application details by ID
 */
export async function getApplicationById(id: string) {
  const ctx = await getCookieContext();
  return getApplicationDetailByIdCached(id, ctx);
}

async function getApplicationDetailByIdCached(id: string, ctx: CookieContext) {
  'use cache';
  cacheLife('seconds');

  const url = apiCentralLab(`/applications/${id}`, 'v1');
  const response = await fetchApi<ApplicationDetailResponse>(url, {
    method: 'GET',
    accessToken: ctx.accessToken,
    cacheTags: [`${APPLICATION_DETAIL_CACHE_TAG}-${id}`],
    logLabel: 'ApplicationDetail',
  });

  if (!response) {
    throw new Error('Failed to fetch application details');
  }

  console.log({ response });

  return response;
}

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
  const ctx = await getCookieContext();
  return getCommentsCached(applicationId, ctx);
}

async function getCommentsCached(applicationId: string, ctx: CookieContext) {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();
  const url = apiCentralLab(`/test-comment/${applicationId}`, 'v1');

  const response = await fetchApi<CommentsApiResponse>(url, {
    method: 'GET',
    accessToken: ctx.accessToken,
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
