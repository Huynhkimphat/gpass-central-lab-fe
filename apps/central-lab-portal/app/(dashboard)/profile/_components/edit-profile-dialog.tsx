'use client';

import { useRouter } from 'next/navigation';
import { useActionState, useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';

import { InputController, MaskedInputController } from '@/components/form-controllers';
import { FormGrid } from '@/components/form-grid';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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

import { updateMyProfile } from '../_lib/actions';
import { type EditMyProfileFormData, editMyProfileSchema } from '../_lib/schema';

interface EditProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: {
    id: string;
    displayName?: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    avatarUrl?: string;
    email?: string;
  };
}

export function EditProfileDialog({ open, onOpenChange, user }: EditProfileDialogProps) {
  const router = useRouter();

  const boundUpdateMyProfile = updateMyProfile.bind(null, user.id);
  const [state, formAction, isPending] = useActionState(boundUpdateMyProfile, null);

  const { control, handleSubmit, setError, reset } = useForm<EditMyProfileFormData>({
    resolver: zodResolver(editMyProfileSchema),
    defaultValues: {
      displayName: user.displayName || '',
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      phoneNumber: user.phone || '',
      avatarUrl: user.avatarUrl || '',
    },
  });

  const watchedAvatarUrl = useWatch({ control, name: 'avatarUrl' });
  const watchedDisplayName = useWatch({ control, name: 'displayName' });
  const watchedFirstName = useWatch({ control, name: 'firstName' });
  const watchedLastName = useWatch({ control, name: 'lastName' });

  const getInitials = (name?: string) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const previewName = watchedDisplayName || `${watchedFirstName} ${watchedLastName}`.trim();

  useEffect(() => {
    if (open) {
      reset({
        displayName: user.displayName || '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phoneNumber: user.phone || '',
        avatarUrl: user.avatarUrl || '',
      });
    }
  }, [open, user, reset]);

  useEffect(() => {
    if (state?.fieldErrors) {
      Object.entries(state.fieldErrors).forEach(([field, message]) => {
        setError(field as keyof EditMyProfileFormData, { message });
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

  const onSubmit = (data: EditMyProfileFormData) => {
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
            <DialogDescription>Update your profile information.</DialogDescription>
          </DialogHeader>

          <div className='mt-4 space-y-4'>
            <div className='flex items-center gap-4 pb-2'>
              <Avatar className='h-16 w-16'>
                <AvatarImage src={watchedAvatarUrl} alt={previewName} />
                <AvatarFallback className='text-lg'>
                  {getInitials(previewName)}
                </AvatarFallback>
              </Avatar>
              <div className='flex-1'>
                <InputController
                  name='avatarUrl'
                  control={control}
                  label='Avatar URL'
                  placeholder='https://example.com/avatar.jpg'
                  disabled={isPending}
                />
              </div>
            </div>

            <InputController
              name='displayName'
              control={control}
              label='Display Name'
              placeholder='Enter display name'
              disabled={isPending}
            />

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

            <MaskedInputController
              name='phoneNumber'
              control={control}
              component={MaskedPhoneNumberInput}
              label='Phone Number'
              placeholder='e.g., 812 345 678'
              disabled={isPending}
            />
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
