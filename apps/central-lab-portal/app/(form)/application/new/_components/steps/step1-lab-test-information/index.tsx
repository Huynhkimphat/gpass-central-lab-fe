'use client';

import { StepContainer } from '@/components/central-lab-application-form/step-container';

import { CentralLabSection } from './_components/CentralLabSection';
import { ContactPersonSection } from './_components/ContactPersonSection';
import { DeliverySection } from './_components/DeliverySection';
import { TaxInvoiceSection } from './_components/TaxInvoiceSection';
import { TestReportSection } from './_components/TestReportSection';
import { useTaxInvoiceLogic } from './_hooks/use-tax-invoice-logic';

export const Step1LabTestInformation = () => {
  const {
    control,
    sameCompanyForTaxReport,
    setSameCompanyForTaxReport,
    isTaxInfoRequired,
  } = useTaxInvoiceLogic();

  return (
    <StepContainer
      title='Lab Test Information'
      description='Please provide your laboratory test information'
    >
      <CentralLabSection />

      <TestReportSection
        sameCompanyForTaxReport={sameCompanyForTaxReport}
        setSameCompanyForTaxReport={setSameCompanyForTaxReport}
      />

      <TaxInvoiceSection
        control={control}
        sameCompanyForTaxReport={sameCompanyForTaxReport}
        isTaxInfoRequired={isTaxInfoRequired}
      />

      <DeliverySection />

      <ContactPersonSection />
    </StepContainer>
  );
};
