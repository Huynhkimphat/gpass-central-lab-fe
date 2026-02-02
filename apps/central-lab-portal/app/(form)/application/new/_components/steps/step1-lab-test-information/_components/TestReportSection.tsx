import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { InputController } from '@/components/form-controllers';
import { FormGrid } from '@/components/form-grid';
import { CollapsibleSection } from '@/components/ui/collapsible-section';

interface TestReportSectionProps {}

export const TestReportSection = ({}: TestReportSectionProps) => {
  const { control } = useFormContext<CentralLabApplicationData>();

  return (
    <CollapsibleSection title='Applicant Information' defaultOpen>
      <div className='space-y-4'>
        <FormGrid columns={2}>
          <InputController
            name='step1LabTestInformation.companyNameTh'
            control={control}
            label='Company Name (Thai)'
            required
            placeholder='Enter company name in Thai'
          />

          <InputController
            name='step1LabTestInformation.companyNameEn'
            control={control}
            label='Company Name (English)'
            placeholder='Enter company name in English'
          />

          <InputController
            name='step1LabTestInformation.companyAddressTh'
            control={control}
            label='Company Address (Thai)'
            required
            placeholder='Enter company address in Thai'
          />

          <InputController
            name='step1LabTestInformation.companyAddressEn'
            control={control}
            label='Company Address (English)'
            placeholder='Enter company address in English'
          />
        </FormGrid>
      </div>
    </CollapsibleSection>
  );
};
