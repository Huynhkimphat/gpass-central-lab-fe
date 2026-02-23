import dayjs from 'dayjs';

import { Sort } from '@/types/common';
import { camelToSnake } from '@/utils/transform';

import {
  AccountApiRequestParam,
  AccountPageProps,
  AccountSearchParams,
} from './type';

/**
 * Parse URL search params to typed AccountSearchParams
 */
export function parseSearchParams(
  queryParams: Awaited<AccountPageProps['searchParams']>
): Partial<AccountSearchParams> {
  const keyword = typeof queryParams.keyword === 'string' ? queryParams.keyword : undefined;
  const createFrom =
    typeof queryParams.createFrom === 'string' ? queryParams.createFrom : undefined;
  const createTo = typeof queryParams.createTo === 'string' ? queryParams.createTo : undefined;

  const page = typeof queryParams.page === 'string' ? parseInt(queryParams.page, 10) : 1;
  const limit = typeof queryParams.limit === 'string' ? parseInt(queryParams.limit, 10) : 20;

  // Parse sort
  let sort: Sort | undefined = undefined;
  if (typeof queryParams.sort === 'string') {
    const [field, direction] = queryParams.sort.split(':');
    if (field && (direction === 'asc' || direction === 'desc')) {
      sort = { field, direction };
    }
  }

  return {
    keyword,
    createFrom,
    createTo,
    page,
    limit,
    sort,
  };
}

/**
 * Convert query object to URL search params string
 */
export function queryToUrlString(query: Partial<AccountSearchParams>): string {
  const params = new URLSearchParams();

  if (query.keyword) params.set('keyword', query.keyword);
  if (query.createFrom) params.set('createFrom', query.createFrom);
  if (query.createTo) params.set('createTo', query.createTo);
  if (query.page) params.set('page', String(query.page));
  if (query.limit) params.set('limit', String(query.limit));
  if (query.sort) {
    params.set('sort', `${query.sort.field}:${query.sort.direction}`);
  }

  return params.toString();
}

/**
 * Get default from date (1 months ago) as unix timestamp string
 */
export function getDefaultFromDate(): string {
  return String(dayjs().subtract(1, 'month').startOf('day').unix());
}

/**
 * Get default to date (today) as unix timestamp string
 */
export function getDefaultToDate(): string {
  return String(dayjs().endOf('day').unix());
}

/**
 * Transform AccountSearchParams to API request params
 * Maps frontend query params to backend API format with validation
 */
export function toApiParams(
  params: Partial<AccountSearchParams>
): Partial<AccountApiRequestParam> {
  const apiParams: Partial<AccountApiRequestParam> = {
    page: 0,
    limit: 20,
  };

  if (params.keyword) apiParams.keyword = params.keyword;

  if (params.createFrom) {
    // If it's already a unix timestamp (number in string form)
    const val = parseInt(params.createFrom, 10);
    const seconds = isNaN(val)
      ? dayjs(params.createFrom).startOf('day').unix()
      : val;
    apiParams.created_at_begin = seconds * 1000;
  }

  if (params.createTo) {
    const val = parseInt(params.createTo, 10);
    const seconds = isNaN(val)
      ? dayjs(params.createTo).endOf('day').unix()
      : val;
    apiParams.created_at_end = seconds * 1000;
  }

  if (params.page) apiParams.page = params.page;

  if (params.limit) apiParams.limit = params.limit;

  if (params.sort?.field !== undefined && params.sort?.direction !== undefined) {
    apiParams.sort_by = camelToSnake(params.sort.field);
    apiParams.sort_dir = params.sort.direction;
  }

  return apiParams;
}
