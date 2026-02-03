import { Edit2 } from 'lucide-react';

import { Step2ApplicantInformationData } from '../step2-applicant-information/schema';
import { SummaryField } from './summary-field';

interface SummarySectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const SummarySection = ({ title, children, className = '' }: SummarySectionProps) => (
  <div className={className}>
    <h4 className='text-lg font-medium text-gray-900 mb-2'>{title}</h4>
    <div>{children}</div>
  </div>
);

interface SummaryStep2Props {
  onHandleEdit?: (step: number) => void;
  step2ApplicantInformation: Step2ApplicantInformationData;
}

export const SummaryStep2 = ({
  onHandleEdit,
  step2ApplicantInformation,
}: SummaryStep2Props) => {
  return (
    <div className='border border-gray-200 rounded-lg p-8 w-full'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-xl font-semibold text-primary'>Applicant Information</h3>
        {onHandleEdit && (
          <button
            type='button'
            onClick={() => onHandleEdit(2)}
            className='flex items-center gap-1 text-sm text-primary hover:text-primary/80'
          >
            <Edit2 className='size-4' />
            Edit
          </button>
        )}
      </div>
      <div className='space-y-10 text-base'>
        {step2ApplicantInformation && (
          <>
            {/* Company Information */}
            <SummarySection title='Company Information'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <SummaryField
                  label='Company Name (Thai)'
                  value={step2ApplicantInformation.companyNameTh}
                />
                <SummaryField
                  label='Company Name (English)'
                  value={step2ApplicantInformation.companyNameEn}
                  isOptional
                />
                <SummaryField
                  label='Company Address (Thai)'
                  value={step2ApplicantInformation.companyAddressTh}
                  colSpan={2}
                />
                <SummaryField
                  label='Company Address (English)'
                  value={step2ApplicantInformation.companyAddressEn}
                  isOptional
                  colSpan={2}
                />
              </div>
            </SummarySection>

            {/* Contact Person */}
            <SummarySection title='Contact Person'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <SummaryField
                  label='Name'
                  value={step2ApplicantInformation.contactPersonName}
                />
                <SummaryField
                  label='Position'
                  value={step2ApplicantInformation.contactPersonPotision}
                  isOptional
                />
                <SummaryField
                  label='Tel'
                  value={step2ApplicantInformation.contactPersonTel}
                />
                <SummaryField
                  label='Mobile'
                  value={step2ApplicantInformation.contactPersonMobile}
                  isOptional
                />
                <SummaryField
                  label='Fax'
                  value={step2ApplicantInformation.contactPersonFax}
                  isOptional
                />
                <SummaryField
                  label='LINE ID'
                  value={step2ApplicantInformation.contactPersonLineId}
                  isOptional
                />
                <SummaryField
                  label='Email'
                  value={step2ApplicantInformation.contactPersonEmail}
                  isOptional
                  colSpan={2}
                />
              </div>
            </SummarySection>
          </>
        )}
      </div>
    </div>
  );
};
