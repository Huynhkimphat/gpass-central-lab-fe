import { camelCase as camelCaseString, snakeCase as snakeCaseString } from 'change-case';
import { camelCase as camelCaseKeys, snakeCase as snakeCaseKeys } from 'change-case/keys';

import { Sort } from '@/lib/types/common';

const camelToSnake = (str: string = '') => snakeCaseString(str);

const toSnake = (obj: unknown): unknown => {
  if (obj instanceof FormData) {
    return obj;
  }
  return snakeCaseKeys(obj, Infinity);
};

const snakeToCamel = (str: string = '') => camelCaseString(str);

const toCamel = (obj: unknown): unknown => {
  return camelCaseKeys(obj, Infinity);
};

export const transformSort = (sort: Sort) => {
  if (!sort.direction) {
    return undefined;
  }

  return sort.direction === 'asc'
    ? camelToSnake(sort.field)
    : `-${camelToSnake(sort.field)}`;
};

export const parseSortString = (sortStr: string | undefined | null): Sort => {
  if (!sortStr) {
    return { field: '', direction: null };
  }

  const direction = sortStr.startsWith('-') ? 'desc' : 'asc';
  const field = sortStr.replace(/^-/, '');

  return { field, direction };
};

export { toCamel, toSnake, snakeToCamel, camelToSnake };
