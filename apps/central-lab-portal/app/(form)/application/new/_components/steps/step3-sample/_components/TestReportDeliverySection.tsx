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
import { Checkbox } from '@/components/ui/checkbox';
import { CollapsibleSection } from '@/components/ui/collapsible-section';
import { FieldLabel } from '@/components/ui/field';
import { RadioGroupItem } from '@/components/ui/radio-group';
import { TestReportTransfer } from '@/types/central-lab-form';

import { SectionTitle } from '../../../section-title';

export const TestReportDeliverySection = () => {
  const { control, watch } = useFormContext<CentralLabApplicationData>();
  const testReportTransfer = watch('step3Sample.testReportTransfer');

  return (
    <>
      <SectionTitle title='Test Report Delivery' className='mb-6' />
      <div className='bg-neutral-100 dark:bg-neutral-900 rounded-lg p-4'>
        <div className='bg-background rounded-lg p-4'>
          <FormGrid columns={2}>
            <CheckboxGroupController
              name='step3Sample.requiredReportIn'
              control={control}
              label='Required Report In'
              description='(กรณีรายงานผล 2 ภาษา คิดค่าบริการ 100฿ / ฉลากโภชนาการ 100฿ (ไม่รวม VAT))'
              required
              className='sm:flex-row sm:gap-8'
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
              className='gap-4'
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

            <FormGrid columns={2}>
              <RadioGroupController
                name='step3Sample.testReportTransfer'
                control={control}
                label='Test report transfer'
                required
                className='mb-6'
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
            </FormGrid>

            {testReportTransfer === TestReportTransfer.OTHER && (
              <InputController
                name='step3Sample.byPostAddress'
                control={control}
                label='Other Address'
                required
                placeholder='Enter other address'
              />
            )}

            <RadioGroupController
              name='step3Sample.testMethod'
              control={control}
              label='Test Method'
              required
              className='sm:flex-row sm:gap-4 mb-6'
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
          </FormGrid>

          {/* Remark (Moved from Step 3) */}
          <TextareaController
            name='step3Sample.remark'
            control={control}
            label='Note'
            placeholder='Enter any remarks (max 1000 characters)'
            maxLength={1000}
            rows={6}
          />
        </div>
      </div>
    </>
  );
};
