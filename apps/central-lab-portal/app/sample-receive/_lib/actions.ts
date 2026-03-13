'use server';

import { apiCentralLab } from '@/utils/api.config';
import { fetchApi, getCookieContext } from '@/utils/fetch-api';

interface SearchApplicationResponse {
  message: string;
  msgCode: string;
  data: {
    id: string;
    status: string;
    type: string;
    number: string;
    createdAt: number;
    content?: any;
  };
  reqId: string;
}

/**
 * Search for an application by its application number
 * @param applicationNumber - The application number to search for
 * @returns The application details if found, or null
 */
export async function searchApplicationByNumber(applicationNumber: string) {
  try {
    const ctx = await getCookieContext();
    const url = apiCentralLab(`/applications/number/${applicationNumber}`, 'v1');

    const response = await fetchApi<SearchApplicationResponse>(url, {
      method: 'GET',
      accessToken: ctx.accessToken,
      logLabel: 'SearchApplication',
    });

    return response;
  } catch (error) {
    console.error(`Error searching application by number ${applicationNumber}:`, error);
    return null;
  }
}
