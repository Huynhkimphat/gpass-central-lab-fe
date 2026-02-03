import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import {
  requiredReportInOptions,
  testReportTransferOptions,
  trInformOptions,
} from '@/app/(form)/application/new/_lib/utils';
import {
  CheckboxGroupController,
  InputController,
  RadioGroupController,
} from '@/components/form-controllers';
import { FormGrid } from '@/components/form-grid';
import { Checkbox } from '@/components/ui/checkbox';
import { CollapsibleSection } from '@/components/ui/collapsible-section';
import { FieldLabel } from '@/components/ui/field';
import { RadioGroupItem } from '@/components/ui/radio-group';
import { TestReportTransfer } from '@/types/central-lab-form';

export const TestReportDeliverySection = () => {
  const { control, watch } = useFormContext<CentralLabApplicationData>();
  const testReportTransfer = watch('step3Sample.testReportTransfer');

  return (
    <CollapsibleSection title='Test Report Delivery' defaultOpen>
      <div className='space-y-4'>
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
            className='sm:flex-row sm:gap-8'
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

          <RadioGroupController
            name='step3Sample.testReportTransfer'
            control={control}
            label='Test report transfer'
            required
          >
            <div className='flex flex-col gap-3'>
              <FieldLabel className='cla-field-value flex items-center gap-2 cursor-pointer font-normal'>
                <RadioGroupItem value={TestReportTransfer.BY_HAND} />
                By hand
              </FieldLabel>

              <div className='flex flex-col gap-2'>
                <span className='text-sm font-medium text-gray-700'>By post</span>
                <div className='pl-4 flex flex-col gap-2'>
                  {testReportTransferOptions
                    .filter((opt) => opt.value !== TestReportTransfer.BY_HAND)
                    .map((option) => (
                      <FieldLabel
                        key={option.value}
                        className='cla-field-value flex items-center gap-2 cursor-pointer font-normal'
                      >
                        <RadioGroupItem value={option.value} />
                        {option.label}
                      </FieldLabel>
                    ))}
                </div>
              </div>
            </div>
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
      </div>
    </CollapsibleSection>
  );
};
