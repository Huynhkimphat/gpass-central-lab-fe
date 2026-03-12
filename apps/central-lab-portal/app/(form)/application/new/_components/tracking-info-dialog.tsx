'use client';

import Image from 'next/image';
import * as React from 'react';

import {
  CheckCircle2,
  Clock,
  Download,
  Leaf,
  MapPin,
  Package,
  Tag,
  X,
} from 'lucide-react';
import QRCode from 'react-qr-code';
import { toast } from 'sonner';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import {
  centralLabBranchOptions,
  labServiceOptions,
} from '@/app/(form)/application/new/_lib/utils';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/providers/locale-context';

interface TrackingInfoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trackingId: string;
  applicationId?: string;
  data: CentralLabApplicationData | null;
}

export const TrackingInfoDialog = ({
  open,
  onOpenChange,
  trackingId,
  applicationId,
  data,
}: TrackingInfoDialogProps) => {
  // const t = useTranslation('features.application.tracking_info');
  const { t } = useTranslation();

  const selectedBranch = centralLabBranchOptions.find(
    (branch) => branch.value === data?.step1ServiceSelection?.centralLabBranch
  );

  const selectedService = labServiceOptions.find(
    (service) => service.value === data?.step1ServiceSelection?.labService
  );

  const sampleName = data?.step1ServiceSelection?.sampleName || 'sample';
  const quantity = data?.step1ServiceSelection?.sampleQuantity || 5;
  const unit = selectedService?.subPlans?.[0]?.unit || 'kg';

  const handleCopy = () => {
    navigator.clipboard.writeText(trackingId);
    toast.success('Copied to clipboard');
  };

  const qrRef = React.useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!qrRef.current) return;

    try {
      const { default: html2canvas } = await import('html2canvas-pro');
      const canvas = await html2canvas(qrRef.current);
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `QR-${trackingId || 'GP-920'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success('Download started');
    } catch (error) {
      console.error('Download QR error:', error);
      toast.error('Failed to download QR code');
    }
  };

  const sampleReceiveUrl = React.useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}/central-lab/sample-receive/${applicationId || trackingId}`;
  }, [applicationId, trackingId]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          'p-0 border-none rounded-3xl bg-background shadow-xl overflow-hidden',
          'max-h-[calc(100dvh-2rem)] sm:max-w-4xl'
        )}
      >
        <div className='grid grid-cols-1 md:grid-cols-2 h-full max-h-[calc(100dvh-2rem)] gap-4'>
          {/* Illustration Container - Sticky on Left for Desktop, Top for Mobile */}
          <div className='relative w-full col-span-1 aspect-video md:aspect-auto h-full min-h-[400px] bg-gray-50 overflow-hidden flex items-center justify-center'>
            {/* Background Illustration (Faded) */}
            <Image
              src='/central-lab/central-lab-shipping-mobile.png'
              alt='Background illustration'
              fill
              className='object-cover opacity-20'
              priority
            />

            {/* Foreground QR Section */}
            <div className='relative z-10 flex flex-col items-center gap-4 w-full px-4'>
              {/* ID Label on top of QR */}
              <p className='rounded-lg border border-green-200 bg-green-50/50 hover:bg-green-50 text-primary font-bold flex items-center justify-center gap-2 p-2 w-[60%] text-2xl text-center'>
                <Package className='size-6' />

                {trackingId || 'BK69/02187'}
              </p>

              <div className='relative w-[60%] sm:w-[60%] aspect-square'>
                <div
                  ref={qrRef}
                  className='p-4 bg-background rounded-2xl w-full h-full shadow-2xl flex items-center justify-center'
                >
                  <QRCode
                    value={sampleReceiveUrl}
                    size={256}
                    style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                    viewBox={`0 0 256 256`}
                  />
                </div>
              </div>

              {/* Download Button below QR */}
              <Button
                variant='default'
                className='w-[60%] py-5 text-lg font-bold capitalize'
                onClick={handleDownload}
              >
                <Download className='size-4' />
                {t('features.application.tracking_info.download_qr')}
              </Button>
            </div>
          </div>

          {/* Content Area */}
          <div className='flex flex-col h-full overflow-y-auto p-5 sm:p-8 space-y-6 col-span-1'>
            {/* Header with App ID Badge */}
            <div className='flex items-start justify-between gap-4'>
              <div className='space-y-1'>
                <DialogTitle className='text-2xl sm:text-3xl font-bold text-foreground leading-tight'>
                  {t('features.application.tracking_info.title')}
                </DialogTitle>
                <p className='text-muted-foreground font-medium'>
                  {t('features.application.tracking_info.to', { lab: 'Central Lab' })}
                </p>
              </div>
            </div>

            {/* Instruction Steps */}
            <div className='space-y-8 py-2'>
              {/* Step 1: Prepare samples */}
              <div className='flex gap-4'>
                <div className='mt-1 bg-green-100 dark:bg-green-900/40 rounded-full p-2 h-fit'>
                  <Leaf className='size-5 text-green-600 dark:text-green-400' />
                </div>
                <div className='space-y-1'>
                  <h3 className='font-bold text-foreground'>
                    {t('features.application.tracking_info.step1.title', {
                      sample: sampleName,
                    })}
                  </h3>
                  <p className='text-sm text-muted-foreground leading-relaxed'>
                    {t('features.application.tracking_info.step1.desc', {
                      quantity,
                      unit,
                    })}
                  </p>
                </div>
              </div>

              {/* Step 2: Label container */}
              <div className='flex gap-4'>
                <div className='mt-1 bg-blue-100 dark:bg-blue-900/40 rounded-full p-2 h-fit'>
                  <Tag className='size-5 text-blue-600 dark:text-blue-400' />
                </div>
                <div className='space-y-3'>
                  <div className='space-y-1'>
                    <h3 className='font-bold text-foreground'>
                      {t('features.application.tracking_info.step2.title')}
                    </h3>
                    <p className='text-sm text-muted-foreground leading-relaxed'>
                      {t('features.application.tracking_info.step2.desc')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 3: Drop off */}
              <div className='flex gap-4'>
                <div className='mt-1 bg-orange-100 dark:bg-orange-900/40 rounded-full p-2 h-fit'>
                  <Package className='size-5 text-orange-600 dark:text-orange-400' />
                </div>
                <div className='space-y-2'>
                  <div className='space-y-1'>
                    <h3 className='font-bold text-foreground'>
                      {t('features.application.tracking_info.step3.title', {
                        branch: selectedBranch?.label || 'Bangkok Branch',
                      })}
                    </h3>
                    {selectedBranch?.address && (
                      <div className='flex gap-1.5 text-sm text-blue-600 dark:text-blue-400'>
                        <MapPin className='size-4 shrink-0 mt-0.5' />
                        <span className='leading-tight'>{selectedBranch.address}</span>
                      </div>
                    )}
                  </div>
                  <p className='text-sm text-muted-foreground leading-relaxed'>
                    {t('features.application.tracking_info.step3.desc')}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Information */}
            <div className='bg-yellow-50/50 dark:bg-yellow-900/10 rounded-2xl p-5 border border-yellow-100/50 dark:border-yellow-900/30 space-y-2'>
              <div className='flex items-center gap-2 text-yellow-700 dark:text-yellow-400 font-bold'>
                <Clock className='size-5' />
                <span>
                  {t('features.application.tracking_info.footer.results', { days: 5 })}
                </span>
              </div>
              <p className='text-sm text-yellow-600/80 dark:text-yellow-400/80 leading-relaxed'>
                {t('features.application.tracking_info.footer.notification')}
              </p>
            </div>

            {/* Fixed Bottom Button Spacer (for mobile) */}
            <div className='pt-4 pb-2'>
              <Button
                onClick={() => onOpenChange(false)}
                className='w-full h-12 rounded-xl text-base font-bold'
              >
                {t('features.application.tracking_info.done')}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
