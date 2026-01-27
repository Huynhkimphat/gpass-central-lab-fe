'use server';

import { cacheLife, revalidateTag } from 'next/cache';

import { Post } from '@/lib/types/post';
import { apiCommunity } from '@/lib/utils/api.config';
import { fetchApi } from '@/lib/utils/fetch-api';

export async function getPostContentById(id: string) {
  return getPostContentByIdCached(id);
}

async function getPostContentByIdCached(id: string) {
  'use cache';
  cacheLife('seconds');

  const url = apiCommunity(`/share/posts/${id}`);
  const response = await fetchApi<{ message: string; data: Post }>(url, {
    method: 'GET',
    cacheTags: [`post-content-${id}`],
    logLabel: 'post-content',
  });

  if (!response) {
    throw new Error('Failed to fetch post content');
  }

  return response.data;
}

export const revalidatePostContentById = async (id: string) => {
  'use server';
  revalidateTag(`post-content-${id}`, { expire: 0 });
};
