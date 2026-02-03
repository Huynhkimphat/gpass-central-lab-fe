import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { InputController, MaskedInputController } from '@/components/form-controllers';
import { FormGrid } from '@/components/form-grid';
import { CollapsibleSection } from '@/components/ui/collapsible-section';
import {
  MaskedFaxNumberInput,
  MaskedPhoneNumberInput,
} from '@/components/ui/masked-input';

export const ContactPersonSection = () => {
  const { control } = useFormContext<CentralLabApplicationData>();

  return (
    <CollapsibleSection title='Contact Person' defaultOpen>
      <FormGrid columns={2}>
        <InputController
          name='step2ApplicantInformation.contactPersonName'
          control={control}
          label='Name'
          required
          placeholder='Enter contact person name'
        />

        <InputController
          name='step2ApplicantInformation.contactPersonPotision'
          control={control}
          label='Position'
          placeholder='Enter position (optional)'
        />

        <MaskedInputController
          name='step2ApplicantInformation.contactPersonTel'
          control={control}
          component={MaskedPhoneNumberInput}
          label='Tel'
          required
          placeholder='Enter phone number'
        />

        <MaskedInputController
          name='step2ApplicantInformation.contactPersonFax'
          control={control}
          component={MaskedFaxNumberInput}
          label='Fax'
          placeholder='Enter fax number'
        />

        <MaskedInputController
          name='step2ApplicantInformation.contactPersonMobile'
          control={control}
          component={MaskedPhoneNumberInput}
          label='Mobile'
          placeholder='Enter mobile number (optional)'
        />

        <InputController
          name='step2ApplicantInformation.contactPersonLineId'
          control={control}
          label='LINE ID'
          placeholder='Enter LINE ID'
        />

        <InputController
          name='step2ApplicantInformation.contactPersonEmail'
          control={control}
          label='E-mail'
          type='email'
          placeholder='Enter email address'
        />
      </FormGrid>
    </CollapsibleSection>
  );
};
