'use server';

import { updateApplicationStatus } from '@/app/(dashboard)/application/[id]/_lib/actions';
import { ApplicationStatus } from '@/app/(dashboard)/application/_lib/type';

/**
 * Update application status to processing (sample received)
 * @param applicationId - The application ID to update status for
 */
export async function receiveSample(applicationId: string) {
  return updateApplicationStatus(applicationId, ApplicationStatus.SAMPLE_RECEIVED);
}
