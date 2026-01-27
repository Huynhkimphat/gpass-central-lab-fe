'use server';

import { cacheLife, revalidateTag } from 'next/cache';

import { Comment } from '@/lib/types/comment';
import { apiCommunity } from '@/lib/utils/api.config';
import { fetchApi } from '@/lib/utils/fetch-api';

export async function getCommentsByPostId(postId: string) {
  return getCommentsByPostIdCached(postId);
}

async function getCommentsByPostIdCached(postId: string) {
  'use cache';
  cacheLife('seconds');

  const url = apiCommunity(`/share/comments?post_id=${postId}`);
  const response = await fetchApi<{ message: string; data: { items: Comment[] } }>(url, {
    method: 'GET',
    cacheTags: [`comments-by-post-${postId}`],
    logLabel: 'comments-by-post',
  });

  if (!response) {
    throw new Error('Failed to fetch comments by post');
  }

  return response.data.items;
}

export const revalidateCommentsByPostId = async (postId: string) => {
  'use server';
  revalidateTag(`comments-by-post-${postId}`, { expire: 0 });
};
