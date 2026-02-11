import { useState } from 'react';

import { Loader2, Plus } from 'lucide-react';
import { useFieldArray, useFormContext } from 'react-hook-form';

import { SectionTitle } from '@/app/(form)/application/new/_components/section-title';
import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { SampleListItem } from '@/components/central-lab-application-form/sample-list-item';
import { StepContainer } from '@/components/central-lab-application-form/step-container';
import {
  CheckboxGroupController,
  RadioGroupController,
  TextareaController,
} from '@/components/form-controllers';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { FieldLabel } from '@/components/ui/field';
import { RadioGroupItem } from '@/components/ui/radio-group';
import { SampleCondition } from '@/types/central-lab-form';

import {
  containerAfterTestedOptions,
  objectivesOptions,
  paymentOptions,
  sampleDeliveryMeansOptions,
  temperatureAtSampleReceivedOptions,
  testMethodOptions,
} from '../../../_lib/utils';
import { TestReportDeliverySection } from './_components/TestReportDeliverySection';

export const Step3Sample = () => {
  const { control, watch } = useFormContext<CentralLabApplicationData>();
  const [isAdding, setIsAdding] = useState(false);

  // Watch conditional fields
  const objectives = watch('step3Sample.objectives');
  const sampleDeliveryMeans = watch('step3Sample.sampleDeliveryMeans');

  // useFieldArray for sample list
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'step3Sample.sampleList',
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
      title='Pick Additional Information'
      description='Please provide sample and option information'
    >
      <div className='space-y-6'>
        {/* Objective */}
        <SectionTitle title='Objective' className='mb-3' />
        <Card>
          <CardContent className='pt-4'>
            <CheckboxGroupController
              name='step3Sample.objectives'
              control={control}
              required
              className='md:grid md:grid-cols-2 md:gap-x-4 mb-4 pt-1'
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
                name='step3Sample.objectivesOther'
                control={control}
                label='Please specify'
                placeholder='Enter other objective (max 500 characters)'
                maxLength={500}
              />
            )}
          </CardContent>
        </Card>

        {/* Fixed fields: Container After Tested, Temperature at Sample Received, Sample Delivery Means, Payment */}
        {/* These fields are now fixed to default values and displayed only in the summary step */}

        {/* Test Report Delivery Section (Moved from Step 3) */}
        <TestReportDeliverySection />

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
