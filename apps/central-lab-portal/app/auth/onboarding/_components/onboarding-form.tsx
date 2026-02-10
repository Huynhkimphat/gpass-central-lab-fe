'use client';

import { useActionState, useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import {
  InputController,
  MaskedInputController,
  SelectController,
} from '@/components/form-controllers';
import { FormGrid } from '@/components/form-grid';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MaskedPhoneNumberInput } from '@/components/ui/masked-input';

import { completeOnboarding } from '../_lib/actions';
import { departmentOptions, labBranchOptions, positionOptions } from '../_lib/options';
import { type OnboardingFormData, onboardingFormSchema } from '../_lib/schema';
import type { OnboardingTokenData } from '../_lib/type';

interface OnboardingFormProps {
  token: string;
  tokenData: OnboardingTokenData;
}

export function OnboardingForm({ token, tokenData }: OnboardingFormProps) {
  // Create bound action with token
  const boundCompleteOnboarding = completeOnboarding.bind(null, token);
  const [state, formAction, isPending] = useActionState(boundCompleteOnboarding, null);

  const { control, handleSubmit, setError } = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      phoneNumber: '',
      department: '',
      position: '',
      labBranch: '',
    },
  });

  // Handle server-side field errors
  useEffect(() => {
    if (state?.fieldErrors) {
      Object.entries(state.fieldErrors).forEach(([field, message]) => {
        setError(field as keyof OnboardingFormData, { message });
      });
    }
    if (state?.error) {
      toast.error(state.error);
    }
  }, [state, setError]);

  const onSubmit = (data: OnboardingFormData) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });
    formAction(formData);
  };

  const getRoleLabel = (role: string) => {
    const labels: Record<string, string> = {
      super_admin: 'Super Admin',
      admin: 'Administrator',
      scientist: 'Lab Scientist',
      clt_admin: 'CLT Admin',
      Member: 'Member',
    };
    return labels[role] || role;
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
      {/* Invitation Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>Invitation Details</CardTitle>
          <CardDescription>
            You have been invited to join the Central Lab System
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm font-medium'>Email</p>
              <p className='text-sm text-muted-foreground'>{tokenData.email}</p>
            </div>
            <Badge variant='secondary'>{getRoleLabel(tokenData.role)}</Badge>
          </div>
          {tokenData.invitedBy && (
            <div>
              <p className='text-sm font-medium'>Invited by</p>
              <p className='text-sm text-muted-foreground'>{tokenData.invitedBy}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Profile Information Card */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>
            Enter your personal details to complete your profile
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <FormGrid columns={2}>
            <InputController
              name='firstName'
              control={control}
              label='First Name'
              required
              placeholder='Enter your first name'
              disabled={isPending}
            />
            <InputController
              name='lastName'
              control={control}
              label='Last Name'
              required
              placeholder='Enter your last name'
              disabled={isPending}
            />
          </FormGrid>

          <FormGrid columns={2}>
            <MaskedInputController
              name='phoneNumber'
              control={control}
              component={MaskedPhoneNumberInput}
              label='Phone Number'
              placeholder='e.g., 812 345 678'
              disabled={isPending}
            />
            <SelectController
              name='position'
              control={control}
              options={positionOptions}
              label='Position'
              placeholder='Select position'
              disabled={isPending}
            />
          </FormGrid>

          <FormGrid columns={2}>
            <SelectController
              name='department'
              control={control}
              options={departmentOptions}
              label='Department'
              placeholder='Select department'
              disabled={isPending}
            />
            <SelectController
              name='labBranch'
              control={control}
              options={labBranchOptions}
              label='Lab Branch'
              placeholder='Select lab branch'
              disabled={isPending}
            />
          </FormGrid>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className='flex justify-end'>
        <Button type='submit' size='lg' disabled={isPending}>
          {isPending && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
          {isPending ? 'Creating Account...' : 'Complete Registration'}
        </Button>
      </div>
    </form>
  );
}
