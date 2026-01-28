import { useEffect, useState } from 'react';

import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';

export const TAX_FIELD_NAMES = [
  'step3Option.taxCompanyName',
  'step3Option.taxCompanyAddress',
  'step3Option.taxIdentificationNumber',
  'step3Option.branchName',
] as const;

export const useTaxInvoiceLogic = () => {
  const { control, watch, trigger, setValue } =
    useFormContext<CentralLabApplicationData>();
  const [sameCompanyForTaxReport, setSameCompanyForTaxReport] = useState<boolean>(false);

  // Watch source fields from Step 1 for sync
  const companyNameTh = watch('step1LabTestInformation.companyNameTh');
  const companyAddressTh = watch('step1LabTestInformation.companyAddressTh');

  // Watch tax fields in Step 3 for "required" calculation
  const taxCompanyName = watch('step3Option.taxCompanyName');
  const taxCompanyAddress = watch('step3Option.taxCompanyAddress');
  const taxIdentificationNumber = watch('step3Option.taxIdentificationNumber');
  const branchName = watch('step3Option.branchName');

  const isTaxInfoRequired = Boolean(
    taxCompanyName?.trim() ||
    taxCompanyAddress?.trim() ||
    taxIdentificationNumber?.trim() ||
    branchName?.trim()
  );

  // Sync logic
  useEffect(() => {
    if (sameCompanyForTaxReport) {
      setValue('step3Option.taxCompanyName', companyNameTh, {
        shouldValidate: true,
      });
      setValue('step3Option.taxCompanyAddress', companyAddressTh, {
        shouldValidate: true,
      });
    }
  }, [sameCompanyForTaxReport, companyNameTh, companyAddressTh, setValue]);

  // Validation logic
  useEffect(() => {
    const subscription = watch((_, { name }) => {
      // Trigger group validation
      if (name && TAX_FIELD_NAMES.some((fieldName) => name.startsWith(fieldName))) {
        trigger(TAX_FIELD_NAMES);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, trigger]);

  return {
    control,
    sameCompanyForTaxReport,
    setSameCompanyForTaxReport,
    isTaxInfoRequired,
  };
};
