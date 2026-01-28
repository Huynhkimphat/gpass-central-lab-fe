import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import {
  byPostOptions,
  requiredReportInOptions,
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

export const TestReportDeliverySection = () => {
  const { control, watch } = useFormContext<CentralLabApplicationData>();
  const byPost = watch('step3Option.byPost');

  return (
    <CollapsibleSection title='Test Report Delivery' defaultOpen>
      <div className='space-y-4'>
        <FormGrid columns={2}>
          <CheckboxGroupController
            name='step3Option.requiredReportIn'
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
            name='step3Option.trInform'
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
            name='step3Option.originalTRTransfer'
            control={control}
            label='Original TR Transfer'
            required
          >
            <FieldLabel className='cla-field-value flex items-center gap-2 cursor-pointer font-normal'>
              <RadioGroupItem value={true as any} />
              By hand
            </FieldLabel>
          </RadioGroupController>

          <RadioGroupController
            name='step3Option.byPost'
            control={control}
            label='By Post'
            required
          >
            {byPostOptions.map((option) => (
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

        {byPost === 'other' && (
          <InputController
            name='step3Option.byPostAddress'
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
