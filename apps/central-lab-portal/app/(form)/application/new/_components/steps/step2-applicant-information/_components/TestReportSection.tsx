import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { InputController } from '@/components/form-controllers';
import { FormGrid } from '@/components/form-grid';
import { Card, CardContent } from '@/components/ui/card';

import { SectionTitle } from '../../../section-title';

export const TestReportSection = () => {
  const { control } = useFormContext<CentralLabApplicationData>();

  return (
    <>
      <SectionTitle title='Farm Information' className='mb-2' />
      <Card>
        <CardContent className='pt-4 pb-2'>
          <FormGrid columns={2}>
            <InputController
              name='step2ApplicantInformation.companyNameTh'
              control={control}
              label='Farm Name (Thai)'
              required
              placeholder='Enter farm name in Thai'
            />

            <InputController
              name='step2ApplicantInformation.companyNameEn'
              control={control}
              label='Farm Name (English)'
              placeholder='Enter farm name in English'
            />
          </FormGrid>

          <FormGrid columns={2} className='mt-3'>
            <InputController
              name='step2ApplicantInformation.companyAddressTh'
              control={control}
              label='Farm Address (Thai)'
              required
              placeholder='Enter farm address in Thai'
            />

            <InputController
              name='step2ApplicantInformation.companyAddressEn'
              control={control}
              label='Farm Address (English)'
              placeholder='Enter farm address in English'
            />
          </FormGrid>
        </CardContent>
      </Card>
    </>
  );
};
