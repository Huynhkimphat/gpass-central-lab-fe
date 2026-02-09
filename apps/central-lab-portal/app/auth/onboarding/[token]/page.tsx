import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { AlertCircle, ArrowLeft } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

import { OnboardingForm } from '../_components/onboarding-form';
import { validateOnboardingToken } from '../_lib/actions';
import type { OnboardingPageProps } from '../_lib/type';

/**
 * User Onboarding Page
 * Allows invited users to complete their profile and set password
 */
export default async function OnboardingPage({ params }: OnboardingPageProps) {
  const { token } = await params;

  // Validate the invitation token
  const result = await validateOnboardingToken(token);

  if (!result.success || !result.data) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-sidebar-accent p-8'>
        <div className='w-full max-w-md space-y-6'>
          <div className='flex items-center gap-4 mb-8'>
            <Image
              src='/central-lab/central-lab-logo.png'
              alt='Central Lab logo'
              width={60}
              height={60}
            />
            <div>
              <h1 className='text-xl font-bold'>Central Lab System</h1>
              <p className='text-sm text-muted-foreground'>User Onboarding</p>
            </div>
          </div>

          <Alert variant='destructive'>
            <AlertCircle className='h-4 w-4' />
            <AlertTitle>Invalid Invitation</AlertTitle>
            <AlertDescription>
              {result.error ||
                'This invitation link is invalid or has expired. Please contact your administrator for a new invitation.'}
            </AlertDescription>
          </Alert>

          <Button variant='outline' className='w-full'>
            <Link href='/auth/login' className='flex items-center'>
              <ArrowLeft className='mr-2 h-4 w-4' />
              Back to Login
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-sidebar-accent'>
      {/* Header */}
      <div className='border-b bg-background'>
        <div className='container mx-auto px-4 py-4'>
          <div className='flex items-center gap-4'>
            <Image
              src='/central-lab/central-lab-logo.png'
              alt='Central Lab logo'
              width={48}
              height={48}
            />
            <div>
              <h1 className='text-lg font-bold'>Central Lab System</h1>
              <p className='text-sm text-muted-foreground'>Complete Your Registration</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className='container mx-auto px-4 py-8'>
        <div className='mx-auto max-w-2xl'>
          <div className='mb-8'>
            <h2 className='text-2xl font-bold'>Welcome to Central Lab</h2>
            <p className='text-muted-foreground mt-2'>
              Complete your profile information and set up your password to get started.
            </p>
          </div>

          <OnboardingForm token={token} tokenData={result.data} />
        </div>
      </div>
    </div>
  );
}
