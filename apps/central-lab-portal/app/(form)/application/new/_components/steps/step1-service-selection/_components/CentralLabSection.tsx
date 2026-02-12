import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { centralLabBranchOptions } from '@/app/(form)/application/new/_lib/utils';
import { RadioGroupController } from '@/components/form-controllers';
import { Card, CardContent } from '@/components/ui/card';
import { FieldLabel } from '@/components/ui/field';
import { RadioGroupItem } from '@/components/ui/radio-group';

import { SectionTitle } from '../../../section-title';

export const CentralLabSection = () => {
  const { control } = useFormContext<CentralLabApplicationData>();

  return (
    <>
      <SectionTitle title='Central Lab Branch' className='mb-3' />
      <Card>
        <CardContent className='pt-4'>
          <RadioGroupController
            name='step1ServiceSelection.centralLabBranch'
            control={control}
            required
            className='md:grid md:grid-cols-2 md:gap-x-4'
          >
            {centralLabBranchOptions.map((option) => (
              <FieldLabel
                key={option.value}
                className='cla-field-value flex items-center gap-3 cursor-pointer font-normal'
              >
                <RadioGroupItem value={option.value} />
                {option.label}
              </FieldLabel>
            ))}
          </RadioGroupController>
        </CardContent>
      </Card>
    </>
  );
};
