'use server';

import { getConfig } from '@/lib/config';

// import { toCamel } from '@/utils/transform';

import {
  ApplicationTestResults,
  TestStatus,
  UserTestResultsResponse,
} from '../_lib/test-results-type';

const { apiUrl } = getConfig();

/**
 * Fetch test results for all applications by a specific user
 * @param userId - The ID of the user
 * @returns Array of application test results
 */
export async function getUserTestResults(
  userId: string
): Promise<ApplicationTestResults[]> {
  try {
    // TODO: Replace with actual API endpoint when available
    // const response = await fetch(`${apiUrl}/v1/test-results/user/${userId}`, {
    //   method: 'GET',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   cache: 'no-store', // Always fetch fresh data
    // });

    // if (!response.ok) {
    //   console.error('Failed to fetch test results:', response.statusText);
    //   // Return mock data for development
    //   return getMockTestResults(userId);
    // }

    // const data: UserTestResultsResponse = toCamel(await response.json());
    // return data.data;

    // For now, return mock data directly
    return getMockTestResults(userId);
  } catch (error) {
    console.error('Error fetching test results:', error);
    return getMockTestResults(userId);
  }
}

/**
 * Mock data generator for development
 * Remove this once the API is available
 *
 * Note: userId parameter is kept for API compatibility but not used in mock data
 * since we don't have actual user IDs yet
 */
function getMockTestResults(_userId: string): ApplicationTestResults[] {
  return [
    {
      applicationId: 'app-001',
      applicationNumber: 'TB-882',
      clientName: 'ThaiBev Export',
      clientId: 'ID: TB-882',
      sampleType: 'Processed Fruit (Mango)',
      collectionDate: '23/01/2026',
      temperature: '4°C',
      testResults: [
        {
          parameter: 'Chlorpyrifos',
          method: 'GC-MS/MS',
          unit: 'mg/kg',
          result: 0.045,
          limit: 0.01,
          status: TestStatus.FAIL,
        },
        {
          parameter: 'Carbendazim',
          method: 'LC-MS/MS',
          unit: 'mg/kg',
          result: 1.2,
          limit: 0.1,
          status: TestStatus.FAIL,
        },
        {
          parameter: 'Lead (Pb)',
          method: 'ICP-OES',
          unit: 'mg/kg',
          result: 0.02,
          limit: 0.1,
          status: TestStatus.PASS,
        },
      ],
      createdAt: new Date().toISOString(),
    },
    {
      applicationId: 'app-002',
      applicationNumber: 'TB-881',
      clientName: 'ThaiBev Export',
      clientId: 'ID: TB-881',
      sampleType: 'Fresh Fruit (Durian)',
      collectionDate: '20/01/2026',
      temperature: '4°C',
      testResults: [
        {
          parameter: 'Ethephon',
          method: 'LC-MS/MS',
          unit: 'mg/kg',
          result: 0.005,
          limit: 0.01,
          status: TestStatus.PASS,
        },
        {
          parameter: 'Prochloraz',
          method: 'GC-MS/MS',
          unit: 'mg/kg',
          result: 0.008,
          limit: 0.01,
          status: TestStatus.PASS,
        },
        {
          parameter: 'Cadmium',
          method: 'ICP-MS',
          unit: 'mg/kg',
          result: 0.03,
          limit: 0.05,
          status: TestStatus.PASS,
        },
      ],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];
}
