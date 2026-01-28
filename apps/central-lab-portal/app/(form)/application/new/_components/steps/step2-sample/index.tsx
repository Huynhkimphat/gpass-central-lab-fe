'use client';

import { useState } from 'react';

import { FileCheck, FlaskConical, Loader2, Plus, Ship } from 'lucide-react';
import { useFieldArray, useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { SampleListItem } from '@/components/central-lab-application-form/sample-list-item';
import { StepContainer } from '@/components/central-lab-application-form/step-container';
import { RadioGroupController, TextareaController } from '@/components/form-controllers';
import { Button } from '@/components/ui/button';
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
import { LabService, SampleCondition } from '@/types/central-lab-form';
import { formatNumber } from '@/utils/number';

import {
  containerAfterTestedOptions,
  labServiceOptions,
  moreInformationOptions,
  objectivesOptions,
  sampleDeliveryMeansOptions,
  temperatureAtSampleReceivedOptions,
} from '../../../_lib/utils';

export const Step2Sample = () => {
  const { control, watch } = useFormContext<CentralLabApplicationData>();
  const [isAdding, setIsAdding] = useState(false);

  // Watch conditional fields
  const objectives = watch('step2Sample.objectives');
  const moreInformation = watch('step2Sample.moreInformation');
  const sampleDeliveryMeans = watch('step2Sample.sampleDeliveryMeans');

  // useFieldArray for sample list
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'step2Sample.sampleList',
  });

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

  const handleAddSample = () => {
    if (isAdding) return;

    setIsAdding(true);

    append({
      sampleName: '',
      customerCode: '',
      quantityPerContainer: 1,
      containerUnit: '',
      totalContainer: 1,
      sampleCondition: SampleCondition.NORMAL,
      testItem: '',
    });

    setTimeout(() => {
      setIsAdding(false);
    }, 300);
  };

  const handleRemoveSample = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  return (
    <StepContainer title='Service' description='Please provide service information'>
      {/* Select Service */}
      <div className='space-y-4'>
        <div className='flex items-center gap-3'>
          <div className='w-1 h-6 bg-green-700 rounded-full' />
          <h3 className='text-xl font-bold text-slate-900'>
            Select Service <span className='text-destructive'>*</span>
          </h3>
        </div>

        <RadioGroupController
          name='step2Sample.labService'
          control={control}
          className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'
        >
          {labServiceOptions.map((option) => (
            <FieldLabel
              key={option.value}
              className={cn(
                'cla-field-value group flex flex-col items-stretch gap-0 p-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all hover:border-primary/50',
                watch('step2Sample.labService') === option.value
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
                        watch('step2Sample.labService') === option.value &&
                          'border-primary'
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

      {/* Objective */}
      <RadioGroupController
        name='step2Sample.objectives'
        control={control}
        label='Objective'
        required
        className='md:grid md:grid-cols-2 md:gap-x-4'
      >
        {objectivesOptions.map((option) => (
          <FieldLabel
            key={option.value}
            className='cla-field-value flex items-center gap-2 cursor-pointer font-normal'
          >
            <RadioGroupItem value={option.value} />
            {option.label}
          </FieldLabel>
        ))}
      </RadioGroupController>

      {objectives === 'other' && (
        <TextareaController
          name='step2Sample.objectivesOther'
          control={control}
          label='Please specify'
          required
          placeholder='Enter other objective (max 500 characters)'
          maxLength={500}
        />
      )}

      {/* More Information */}
      <RadioGroupController
        name='step2Sample.moreInformation'
        control={control}
        label='More Information'
      >
        {moreInformationOptions.map((option) => (
          <FieldLabel
            key={option.value}
            className='cla-field-value flex items-center cursor-pointer font-normal'
          >
            <RadioGroupItem value={option.value} />
            {option.label}
          </FieldLabel>
        ))}
      </RadioGroupController>

      {moreInformation === 'show-standard-limitation' && (
        <TextareaController
          name='step2Sample.standardLimitation'
          control={control}
          label='Standard Limitation'
          required
          placeholder='Enter standard limitation (max 500 characters)'
          maxLength={500}
        />
      )}

      {/* Container After Tested */}
      <RadioGroupController
        name='step2Sample.containerAfterTested'
        control={control}
        label='Container After Tested'
        required
      >
        {containerAfterTestedOptions.map((option) => (
          <FieldLabel
            key={option.value}
            className='cla-field-value flex items-center cursor-pointer font-normal'
          >
            <RadioGroupItem value={option.value} />
            {option.label}
          </FieldLabel>
        ))}
      </RadioGroupController>

      {/* Temperature at Sample Received */}
      <RadioGroupController
        name='step2Sample.temperatureAtSampleReceived'
        control={control}
        label='Temperature at Sample Received'
        required
        className='sm:flex-row sm:gap-8'
      >
        {temperatureAtSampleReceivedOptions.map((option) => (
          <FieldLabel
            key={option.value}
            className='cla-field-value flex items-center cursor-pointer font-normal'
          >
            <RadioGroupItem value={option.value} />
            {option.label}
          </FieldLabel>
        ))}
      </RadioGroupController>

      {/* Sample Delivery Means */}
      <RadioGroupController
        name='step2Sample.sampleDeliveryMeans'
        control={control}
        label='Sample Delivery Means'
        required
      >
        {sampleDeliveryMeansOptions.map((option) => (
          <FieldLabel
            key={option.value}
            className='cla-field-value flex items-center cursor-pointer font-normal'
          >
            <RadioGroupItem value={option.value} />
            {option.label}
          </FieldLabel>
        ))}
      </RadioGroupController>

      {sampleDeliveryMeans === 'other' && (
        <TextareaController
          name='step2Sample.sampleDeliveryMeansOther'
          control={control}
          label='Please specify'
          required
          placeholder='Enter other delivery means (max 500 characters)'
          maxLength={500}
        />
      )}

      {/* Sample List */}
      {/* Sample list: hidden for now since we keep the default value */}
      {/* TODO: remove this section later */}
      <div className='hidden space-y-4'>
        <div className='flex items-center justify-between'>
          <h3 className='text-lg font-semibold text-gray-900'>
            Sample List <span className='text-red-500'>*</span>
          </h3>
          <Button
            type='button'
            variant='outline'
            size='lg'
            onClick={handleAddSample}
            disabled={isAdding}
          >
            {isAdding ? (
              <Loader2 className='size-5 mr-2 animate-spin' />
            ) : (
              <Plus className='size-5 mr-2' />
            )}
            Add Sample
          </Button>
        </div>

        <div className='space-y-4'>
          {fields.map((field, index) => (
            <SampleListItem
              key={field.id}
              index={index}
              onRemove={() => handleRemoveSample(index)}
            />
          ))}
        </div>
      </div>
    </StepContainer>
  );
};
