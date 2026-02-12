'use client';

import CentralLabInfo from '@/components/central-lab-info';

import { useFormSubmit } from '../_hooks/use-form-submit';

export default function FormHeader() {
  const { optimisticSubmissions } = useFormSubmit();
  const submissionCount = optimisticSubmissions.length;

  return (
    <>
      <CentralLabInfo className='mb-8' />
      {/* <h1 className='text-3xl md:text-4xl font-bold text-primary mb-2'>
        Central Lab Application Form
      </h1>
      <p className='text-base text-gray-600'>
        Please complete all required fields marked with an asterisk
        <span className='text-red-500 ml-1'>*</span>
      </p> */}
      {submissionCount > 0 && (
        <p className='text-sm text-green-600 mt-2'>
          {`${submissionCount} submission${submissionCount > 1 ? 's' : ''} processed`}
        </p>
      )}
    </>
  );
}
