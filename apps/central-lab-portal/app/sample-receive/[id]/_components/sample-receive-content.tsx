'use client';

import { useTransition } from 'react';

import {
  IconCalendar,
  IconFlask,
  IconMapPin,
  IconPackage,
  IconUser,
} from '@tabler/icons-react';
import { toast } from 'sonner';

import {
  getServiceConfig,
  getStatusConfig,
} from '@/app/(dashboard)/application/_lib/config';
import {
  ApplicationData,
  ApplicationStatus,
} from '@/app/(dashboard)/application/_lib/type';
import { getCentralLabBranchByCode } from '@/app/(form)/application/new/_lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import useFormatDate from '@/hooks/use-format-date';
import { useTranslation } from '@/providers/locale-context';

import { receiveSample } from '../_lib/actions';

interface SampleReceiveContentProps {
  application: ApplicationData;
}

export function SampleReceiveContent({ application }: SampleReceiveContentProps) {
  const { t } = useTranslation();
  const { formatDate } = useFormatDate();
  const [isPending, startTransition] = useTransition();

  const statusInfo = getStatusConfig(application.status);
  const serviceInfo = getServiceConfig(
    application?.content?.step1ServiceSelection?.labService
  );
  const isAlreadyReceived = application.status === ApplicationStatus.SAMPLE_RECEIVED;
  console.log('rs app: ', application);
  const handleReceive = () => {
    startTransition(async () => {
      try {
        await receiveSample(application.id);
        toast.success(t('features.sample_receive.success_message'));
      } catch (error) {
        console.error('Receive sample error:', error);
        toast.error(t('features.sample_receive.error_message'));
      }
    });
  };

  return (
    <div className='flex flex-col min-h-screen bg-sidebar-accent pb-24'>
      {/* Header */}
      <div className='bg-background border-b px-4 py-6 shadow-sm'>
        <div className='max-w-md mx-auto w-full text-center space-y-2'>
          <h1 className='text-2xl font-bold text-foreground'>
            {t('features.sample_receive.title')}
          </h1>
          <p className='text-sm text-muted-foreground'>
            {t('features.sample_receive.subtitle')}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className='flex-1 p-4 md:p-6'>
        <div className='max-w-md mx-auto w-full space-y-4'>
          <Card size='sm' className='border-none shadow-md overflow-hidden'>
            <CardHeader className='border-b bg-muted/30'>
              <div className='flex items-center justify-between gap-4'>
                <div className='flex items-center gap-2 min-w-0'>
                  <IconPackage className='size-5 text-primary shrink-0' />
                  <CardTitle className='text-lg font-bold truncate'>
                    {application.number}
                  </CardTitle>
                </div>
                <Badge variant={statusInfo.variant} className='shrink-0'>
                  {statusInfo.label}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className='py-6 space-y-6'>
              {/* Detail Items */}
              <div className='space-y-4'>
                <div className='flex items-start gap-3'>
                  <div className='p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20'>
                    <IconFlask className='size-5 text-blue-600 dark:text-blue-400' />
                  </div>
                  <div className='space-y-0.5'>
                    <p className='text-[10px] font-bold uppercase tracking-wider text-muted-foreground'>
                      {t('features.sample_receive.service')}
                    </p>
                    <p className='font-medium text-sm leading-tight'>
                      {serviceInfo.label}
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='p-2 rounded-lg bg-green-50 dark:bg-green-900/20'>
                    <IconMapPin className='size-5 text-green-600 dark:text-green-400' />
                  </div>
                  <div className='space-y-0.5'>
                    <p className='text-[10px] font-bold uppercase tracking-wider text-muted-foreground'>
                      {t('features.sample_receive.lab_branch')}
                    </p>
                    <p className='font-medium text-sm leading-tight'>
                      {getCentralLabBranchByCode(
                        application?.content?.step1ServiceSelection?.centralLabBranch
                      )?.label || '-'}
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='p-2 rounded-lg bg-orange-50 dark:bg-orange-900/20'>
                    <IconCalendar className='size-5 text-orange-600 dark:text-orange-400' />
                  </div>
                  <div className='space-y-0.5'>
                    <p className='text-[10px] font-bold uppercase tracking-wider text-muted-foreground'>
                      {t('features.sample_receive.created_date')}
                    </p>
                    <p className='font-medium text-sm leading-tight'>
                      {application.createdAt ? formatDate(application.createdAt) : '-'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Applicant Section */}
              {/* {application.userCreated?.data && ( */}
              <div className='pt-6 border-t'>
                <div className='flex items-start gap-3'>
                  <div className='p-2 rounded-lg bg-muted'>
                    <IconUser className='size-5 text-muted-foreground' />
                  </div>
                  <div className='space-y-1'>
                    <p className='text-[10px] font-bold uppercase tracking-wider text-muted-foreground'>
                      {t('features.sample_receive.applicant_info')}
                    </p>
                    <p className='font-bold text-sm leading-none'>
                      {application.userCreated?.data?.firstName}{' '}
                      {application.userCreated?.data?.lastName}
                    </p>
                    <p className='text-xs text-muted-foreground'>
                      {application.userCreated?.data?.email}
                    </p>
                  </div>
                </div>
              </div>
              {/* } */}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Bar */}
      <div className='fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-md border-t safe-area-pb z-10'>
        <div className='max-w-md mx-auto w-full'>
          <AlertDialog>
            <AlertDialogTrigger
              render={
                <Button
                  size='lg'
                  className='w-full h-14 text-lg font-bold rounded-xl shadow-lg'
                  disabled={isPending || isAlreadyReceived}
                  variant={isAlreadyReceived ? 'secondary' : 'default'}
                >
                  {isAlreadyReceived
                    ? t('features.sample_receive.already_received')
                    : t('features.sample_receive.receive_button')}
                </Button>
              }
            />
            <AlertDialogContent className='rounded-3xl max-w-[90vw] sm:max-w-md'>
              <AlertDialogHeader>
                <AlertDialogTitle className='text-xl'>
                  {t('features.sample_receive.confirm_title')}
                </AlertDialogTitle>
                <AlertDialogDescription className='text-base'>
                  {t('features.sample_receive.confirm_description')}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className='flex flex-row gap-3 sm:flex-row'>
                <AlertDialogCancel className='flex-1 rounded-xl h-12 mt-0'>
                  {t('features.sample_receive.cancel_action')}
                </AlertDialogCancel>
                <AlertDialogAction
                  className='flex-1 rounded-xl h-12'
                  onClick={(e) => {
                    e.preventDefault();
                    handleReceive();
                  }}
                  disabled={isPending}
                >
                  {isPending ? '...' : t('features.sample_receive.confirm_action')}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}
