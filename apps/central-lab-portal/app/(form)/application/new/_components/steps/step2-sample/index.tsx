import { useState } from 'react';

import { Loader2, Plus } from 'lucide-react';
import { useFieldArray, useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { SampleListItem } from '@/components/central-lab-application-form/sample-list-item';
import { StepContainer } from '@/components/central-lab-application-form/step-container';
import {
  CheckboxGroupController,
  RadioGroupController,
  TextareaController,
} from '@/components/form-controllers';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { FieldLabel } from '@/components/ui/field';
import { RadioGroupItem } from '@/components/ui/radio-group';
import { SampleCondition } from '@/types/central-lab-form';

import {
  containerAfterTestedOptions,
  moreInformationOptions,
  objectivesOptions,
  paymentOptions,
  sampleDeliveryMeansOptions,
  temperatureAtSampleReceivedOptions,
  testMethodOptions,
} from '../../../_lib/utils';
import { TestReportDeliverySection } from './_components/TestReportDeliverySection';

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
    <StepContainer
      title='Option'
      description='Please provide sample and option information'
    >
      <div className='space-y-7'>
        {/* Objective */}
        <CheckboxGroupController
          name='step2Sample.objectives'
          control={control}
          label='Objective'
          required
          className='md:grid md:grid-cols-2 md:gap-x-4'
        >
          {({ value, onChange }) =>
            objectivesOptions.map((option) => (
              <FieldLabel
                key={option.value}
                className='cla-field-value flex items-center gap-2 cursor-pointer font-normal'
              >
                <Checkbox
                  value={option.value}
                  checked={value?.includes(option.value)}
                  onCheckedChange={(checked) =>
                    onChange(option.value, checked as boolean)
                  }
                />
                {option.label}
              </FieldLabel>
            ))
          }
        </CheckboxGroupController>

        {objectives?.includes('other') && (
          <TextareaController
            name='step2Sample.objectivesOther'
            control={control}
            label='Please specify'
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
            placeholder='Enter standard limitation (max 500 characters)'
            maxLength={500}
          />
        )}

        {/* Container After Tested */}
        <RadioGroupController
          name='step2Sample.containerAfterTested'
          control={control}
          label='Container After Tested'
          readOnly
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
          className='sm:flex-row sm:gap-4'
          readOnly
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
          readOnly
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

        {/* Test Report Delivery Section (Moved from Step 3) */}
        <TestReportDeliverySection />

        {/* Test Method (Moved from Step 3) */}
        <RadioGroupController
          name='step2Sample.testMethod'
          control={control}
          label='Test Method'
          required
          className='sm:flex-row sm:gap-4'
        >
          {testMethodOptions.map((option) => (
            <FieldLabel
              key={option.value}
              className='cla-field-value flex items-center cursor-pointer font-normal'
            >
              <RadioGroupItem value={option.value} />
              {option.label}
            </FieldLabel>
          ))}
        </RadioGroupController>

        {/* Remark (Moved from Step 3) */}
        <TextareaController
          name='step2Sample.remark'
          control={control}
          label='Note'
          placeholder='Enter any remarks (max 1000 characters)'
          maxLength={1000}
          rows={6}
        />

        {/* Payment (Moved from Step 3) */}
        <RadioGroupController
          name='step2Sample.payment'
          control={control}
          label='Payment'
          required
        >
          {paymentOptions.map((option) => (
            <FieldLabel
              key={option.value}
              className='cla-field-value flex items-center cursor-pointer font-normal'
            >
              <RadioGroupItem value={option.value} />
              {option.label}
            </FieldLabel>
          ))}
        </RadioGroupController>

        {/* Sample List */}
        {/* Sample list: hidden for now since we keep the default value */}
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
      </div>
    </StepContainer>
  );
};
