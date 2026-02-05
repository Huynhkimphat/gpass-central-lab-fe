import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { InputController } from '@/components/form-controllers';
import { FormGrid } from '@/components/form-grid';

import { SectionTitle } from '../../../section-title';

interface TestReportSectionProps {}

export const TestReportSection = ({}: TestReportSectionProps) => {
  const { control } = useFormContext<CentralLabApplicationData>();

  return (
    <>
      <SectionTitle title='Farm Information' className='mb-6' />
      <div className='bg-neutral-100 dark:bg-neutral-900 rounded-lg p-4'>
        <FormGrid columns={2} className='bg-background rounded-lg p-4'>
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
      </div>
    </>
  );
};
