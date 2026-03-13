'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { useState, useTransition } from 'react';

import {
  IconArrowLeft,
  IconCalendar,
  IconFlask,
  IconMapPin,
  IconPackage,
  IconUser,
} from '@tabler/icons-react';
import { Loader2 } from 'lucide-react';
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
import { SettingsGroupButton } from '@/components/settings-group-button';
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
import { Step1 } from './steps/step1';
import { Step2 } from './steps/step2';
import { Step3 } from './steps/step3';
import { Step4 } from './steps/step4';

interface SampleReceiveContentProps {
  application: ApplicationData;
}

export function SampleReceiveContent({ application }: SampleReceiveContentProps) {
  const { t } = useTranslation();
  const { formatDate } = useFormatDate();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);

  const statusInfo = getStatusConfig(application.status);
  const isAlreadyReceived =
    application.status === ApplicationStatus.SAMPLE_RECEIVED ||
    application.status === ApplicationStatus.PROCESSING;
  const handleReceive = () => {
    startTransition(async () => {
      try {
        await receiveSample(application.id);
        toast.success(t('features.sample_receive.success_message'));
        setIsOpen(false);
      } catch (error) {
        console.error('Receive sample error:', error);
        toast.error(t('features.sample_receive.error_message'));
      }
    });
  };

  return (
    <div className='flex flex-col min-h-screen bg-sidebar-accent pb-24'>
      {/* Header */}
      <div className='bg-primary flex items-center justify-between'>
        <Button
          variant='ghost'
          size='icon'
          className='text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground rounded-full h-10 w-10'
          render={<Link href={'/sample-receive' as Route} />}
        >
          <IconArrowLeft className='size-6' />
        </Button>
        <div className='z-50'>
          <SettingsGroupButton className='text-primary-foreground' />
        </div>
      </div>
      <div className='bg-primary border-b px-4 pb-6 shadow-sm relative'>
        <div className='max-w-md mx-auto w-full relative'>
          <div className='text-center space-y-1'>
            <h1 className='text-2xl font-bold text-primary-foreground'>
              {t('features.sample_receive.title')}
            </h1>
            <p className='text-sm text-primary-foreground'>
              {t('features.sample_receive.subtitle')}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className='flex-1 p-4 md:p-6'>
        <div className='max-w-md mx-auto w-full space-y-4'>
          <Card size='sm' className='border-none shadow-md overflow-hidden'>
            <CardHeader className='border-b bg-muted/30'>
              <div className='flex flex-col items-start justify-between gap-4'>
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
              {application.content && (
                <>
                  <Step1 data={application.content?.step1ServiceSelection} />
                  <Step2 data={application.content?.step2ApplicantInformation} />
                  <Step3 data={application.content?.step3Sample} />
                  <Step4 data={application.content?.step4SummaryAndSubmit} />
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Bar */}
      <div className='fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-md border-t safe-area-pb z-10'>
        <div className='max-w-md mx-auto w-full'>
          <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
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
                  {isPending ? (
                    <Loader2 className='size-4 animate-spin' />
                  ) : (
                    t('features.sample_receive.confirm_action')
                  )}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}
