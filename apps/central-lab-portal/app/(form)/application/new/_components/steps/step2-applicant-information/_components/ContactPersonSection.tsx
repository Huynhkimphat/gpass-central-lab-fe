import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { InputController, MaskedInputController } from '@/components/form-controllers';
import { FormGrid } from '@/components/form-grid';
import { Card, CardContent } from '@/components/ui/card';
import {
  MaskedFaxNumberInput,
  MaskedPhoneNumberInput,
} from '@/components/ui/masked-input';

import { SectionTitle } from '../../../section-title';

export const ContactPersonSection = () => {
  const { control } = useFormContext<CentralLabApplicationData>();

  return (
    <>
      <SectionTitle title='Contact Person' className='mb-3' />
      <Card>
        <CardContent className='pt-4'>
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
        </CardContent>
      </Card>
    </>
  );
};
