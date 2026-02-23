import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import {
  requiredReportInOptions,
  testMethodOptions,
  testReportTransferOptions,
  trInformOptions,
} from '@/app/(form)/application/new/_lib/utils';
import {
  CheckboxGroupController,
  InputController,
  RadioGroupController,
  TextareaController,
} from '@/components/form-controllers';
import { FormGrid } from '@/components/form-grid';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { FieldLabel } from '@/components/ui/field';
import { RadioGroupItem } from '@/components/ui/radio-group';
import { TestReportTransfer } from '@/types/central-lab-form';

import { SectionTitle } from '../../../section-title';

export const TestReportDeliverySection = () => {
  const { control, watch } = useFormContext<CentralLabApplicationData>();
  const testReportTransfer = watch('step3Sample.testReportTransfer');

  return (
    <div>
      <SectionTitle title='Test Report Delivery' className='mb-2' />
      <Card size='sm'>
        <CardContent className='p-2'>
          <FormGrid columns={2}>
            <CheckboxGroupController
              name='step3Sample.requiredReportIn'
              control={control}
              label='Required Report In'
              description='(กรณีรายงานผล 2 ภาษา คิดค่าบริการ 100฿ / ฉลากโภชนาการ 100฿ (ไม่รวม VAT))'
              required
              className='sm:flex-row gap-2 sm:gap-7'
            >
              {({ value, onChange }) => {
                const valueSet = new Set(value);
                return (
                  <>
                    {requiredReportInOptions.map((option) => (
                      <FieldLabel
                        key={option.value}
                        className='cla-field-value flex items-center cursor-pointer font-normal'
                      >
                        <Checkbox
                          value={option.value}
                          checked={valueSet.has(option.value)}
                          onCheckedChange={(checked) =>
                            onChange(option.value, checked as boolean)
                          }
                        />
                        {option.label}
                      </FieldLabel>
                    ))}
                  </>
                );
              }}
            </CheckboxGroupController>

            <RadioGroupController
              name='step3Sample.trInform'
              control={control}
              label='Test Report Inform via'
              required
              className='sm:flex-row sm:gap-6'
            >
              {trInformOptions.map((option) => (
                <FieldLabel
                  key={option.value}
                  className='cla-field-value flex items-center gap-2 cursor-pointer font-normal'
                >
                  <RadioGroupItem value={option.value} />
                  {option.label}
                </FieldLabel>
              ))}
            </RadioGroupController>
          </FormGrid>

          <FormGrid columns={2} className='mt-4'>
            <RadioGroupController
              name='step3Sample.testReportTransfer'
              control={control}
              label='Test Report Transfer'
              required
              className='gap-3'
            >
              {testReportTransferOptions.map((option) => (
                <FieldLabel
                  key={option.value}
                  className='cla-field-value flex items-center gap-2 cursor-pointer font-normal'
                >
                  <RadioGroupItem value={option.value} />
                  {option.label}
                </FieldLabel>
              ))}
            </RadioGroupController>

            <RadioGroupController
              name='step3Sample.testMethod'
              control={control}
              label='Test Method'
              className='sm:flex-row sm:gap-6'
            >
              {testMethodOptions.map((option) => (
                <FieldLabel
                  key={option.value}
                  className='cla-field-value flex items-center gap-2 cursor-pointer font-normal'
                >
                  <RadioGroupItem value={option.value} />
                  {option.label}
                </FieldLabel>
              ))}
            </RadioGroupController>
          </FormGrid>

          {testReportTransfer === TestReportTransfer.OTHER && (
            <div className='mt-4'>
              <InputController
                name='step3Sample.byPostAddress'
                control={control}
                label='Other Address'
                required
                placeholder='Enter other address'
              />
            </div>
          )}

          <div className='mt-4'>
            <TextareaController
              name='step3Sample.remark'
              control={control}
              label='Note'
              placeholder='Enter any remarks (max 1000 characters)'
              maxLength={1000}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
