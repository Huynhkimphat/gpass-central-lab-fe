import { FileCheck, FlaskConical, Plus, Ship } from 'lucide-react';
import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { labServiceOptions } from '@/app/(form)/application/new/_lib/utils';
import { RadioGroupController } from '@/components/form-controllers';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FieldLabel } from '@/components/ui/field';
import { RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { LabService } from '@/types/central-lab-form';
import { formatNumber } from '@/utils/number';

export const ServiceSection = () => {
  const { control, watch } = useFormContext<CentralLabApplicationData>();
  const selectedService = watch('step1LabTestInformation.labService');

  const getServiceIcon = (service: string) => {
    switch (service) {
      case LabService.EXPORT_TO_CHINA:
        return <Ship className='size-6 text-green-700' />;
      case LabService.CADMIUM:
        return <FlaskConical className='size-6 text-green-700' />;
      case LabService.GMP_DURIAN:
      case LabService.GMP_MANGOSTEEN:
        return <FileCheck className='size-6 text-green-700' />;
      default:
        return <Plus className='size-6 text-green-700' />;
    }
  };

  return (
    <div className='space-y-4'>
      <div className='flex items-center gap-3'>
        <div className='w-1 h-6 bg-green-700 rounded-full' />
        <h3 className='text-lg font-semibold text-slate-900'>
          Select Service <span className='text-destructive'>*</span>
        </h3>
      </div>

      <RadioGroupController
        name='step1LabTestInformation.labService'
        control={control}
        className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'
      >
        {labServiceOptions.map((option) => (
          <FieldLabel
            key={option.value}
            className={cn(
              'cla-field-value group flex flex-col items-stretch gap-0 p-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all hover:border-primary/50',
              selectedService === option.value
                ? 'border-primary bg-primary/2'
                : 'border-slate-200 bg-white'
            )}
          >
            <Card className='border-0 shadow-none bg-transparent py-0 h-full flex flex-col'>
              <CardHeader className='flex flex-row items-start justify-between p-5 pb-2'>
                <div className='flex flex-col gap-3 flex-1'>
                  {getServiceIcon(option.value)}
                  <CardTitle className='text-[15px] font-bold text-slate-900 pr-2 leading-tight'>
                    {option.label}
                  </CardTitle>
                </div>
                <CardAction className='m-0'>
                  <RadioGroupItem
                    value={option.value}
                    className={cn(
                      'size-5 border-2',
                      selectedService === option.value && 'border-primary'
                    )}
                  />
                </CardAction>
              </CardHeader>
              <CardContent className='px-5 pb-4 flex-1'>
                <CardDescription className='text-sm text-slate-500 leading-normal'>
                  {option.description}
                </CardDescription>
              </CardContent>
              <CardFooter className='px-5 pb-5 pt-0 flex justify-between items-end'>
                <div className='flex flex-col gap-0.5'>
                  <span className='text-[10px] font-semibold text-slate-400 uppercase leading-none'>
                    Estimate Time
                  </span>
                  <span className='text-sm font-bold text-slate-700 leading-none'>
                    {option.testingTime}
                  </span>
                </div>
                <div className='text-lg font-bold text-green-700 leading-none'>
                  {option.price > 0 ? (
                    <>
                      <span className='text-sm font-medium mr-1'>฿</span>
                      {formatNumber(option.price)}
                    </>
                  ) : (
                    'Free'
                  )}
                </div>
              </CardFooter>
            </Card>
          </FieldLabel>
        ))}
      </RadioGroupController>
    </div>
  );
};
