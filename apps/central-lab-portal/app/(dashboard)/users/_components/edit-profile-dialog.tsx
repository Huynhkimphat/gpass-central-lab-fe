'use client';

import { useRouter } from 'next/navigation';
import { useActionState, useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import {
  departmentOptions,
  labBranchOptions,
  positionOptions,
} from '@/app/auth/onboarding/_lib/options';
import {
  InputController,
  MaskedInputController,
  SelectController,
} from '@/components/form-controllers';
import { FormGrid } from '@/components/form-grid';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { MaskedPhoneNumberInput } from '@/components/ui/masked-input';

import { updateUserProfile } from '../_lib/actions';
import { type EditProfileFormData, editProfileSchema } from '../_lib/schema';
import type { UserData } from '../_lib/type';

interface EditProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  userData: UserData;
}

export function EditProfileDialog({
  open,
  onOpenChange,
  userId,
  userData,
}: EditProfileDialogProps) {
  const router = useRouter();

  // Bind userId to the action
  const boundUpdateUserProfile = updateUserProfile.bind(null, userId);
  const [state, formAction, isPending] = useActionState(boundUpdateUserProfile, null);

  // Parse name into firstName and lastName
  const parseName = (name?: string) => {
    if (!name) return { firstName: '', lastName: '' };
    const parts = name.split(' ');
    return {
      firstName: parts[0] || '',
      lastName: parts.slice(1).join(' ') || '',
    };
  };

  const { firstName: defaultFirstName, lastName: defaultLastName } = parseName(
    userData.name ||
      `${userData?.data?.firstName || ''} ${userData?.data?.lastName || ''}`
  );

  const { control, handleSubmit, setError, reset } = useForm<EditProfileFormData>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      firstName: defaultFirstName,
      lastName: defaultLastName,
      phoneNumber: userData.phoneNumber || '',
      department: userData.department || '',
      position: userData.position || '',
      labBranch: userData.labBranch || '',
    },
  });

  // Reset form when dialog opens with fresh data
  useEffect(() => {
    if (open) {
      const { firstName, lastName } = parseName(
        userData.name ||
          `${userData?.data?.firstName || ''} ${userData?.data?.lastName || ''}`
      );
      reset({
        firstName,
        lastName,
        phoneNumber: userData.phoneNumber || '',
        department: userData.department || '',
        position: userData.position || '',
        labBranch: userData.labBranch || '',
      });
    }
  }, [open, userData, reset]);

  // Handle server-side field errors
  useEffect(() => {
    if (state?.fieldErrors) {
      Object.entries(state.fieldErrors).forEach(([field, message]) => {
        setError(field as keyof EditProfileFormData, { message });
      });
    }
    if (state?.error) {
      toast.error(state.error);
    }
    if (state?.success) {
      toast.success(state.message);
      onOpenChange(false);
      router.refresh();
    }
  }, [state, setError, onOpenChange, router]);

  const onSubmit = (data: EditProfileFormData) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });
    formAction(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[600px]'>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle className='text-lg font-medium'>Edit Profile</DialogTitle>
            <DialogDescription>Update user profile information.</DialogDescription>
          </DialogHeader>

          <div className='mt-4 space-y-4'>
            <FormGrid columns={2}>
              <InputController
                name='firstName'
                control={control}
                label='First Name'
                required
                placeholder='Enter first name'
                disabled={isPending}
              />
              <InputController
                name='lastName'
                control={control}
                label='Last Name'
                required
                placeholder='Enter last name'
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
          </div>

          <DialogFooter className='mt-6'>
            <Button
              type='button'
              variant='outline'
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type='submit' disabled={isPending}>
              {isPending && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
              {isPending ? 'Saving...' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
