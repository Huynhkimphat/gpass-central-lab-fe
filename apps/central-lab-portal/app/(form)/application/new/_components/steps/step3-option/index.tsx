'use client';

import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { StepContainer } from '@/components/central-lab-application-form/step-container';
import { RadioGroupController, TextareaController } from '@/components/form-controllers';
import { FieldLabel } from '@/components/ui/field';
import { RadioGroupItem } from '@/components/ui/radio-group';

import { paymentOptions, testMethodOptions } from '../../../_lib/utils';
import { TaxInvoiceSection } from './_components/TaxInvoiceSection';
import { TestReportDeliverySection } from './_components/TestReportDeliverySection';
import { useTaxInvoiceLogic } from './_hooks/use-tax-invoice-logic';

export const Step3Option = () => {
  const { control } = useFormContext<CentralLabApplicationData>();
  const { sameCompanyForTaxReport, setSameCompanyForTaxReport, isTaxInfoRequired } =
    useTaxInvoiceLogic();

  return (
    <StepContainer title='Option' description='Please select your preferences'>
      <div className='space-y-7'>
        <TestReportDeliverySection />

        <div className='bg-white rounded-lg border border-slate-200 p-6 space-y-6'>
          <div className='flex items-center gap-2'>
            <div className='w-1 h-6 bg-green-700 rounded-full' />
            <h3 className='text-lg font-bold text-slate-900'>Billing Information</h3>
          </div>

          <div className='flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-lg border border-slate-100'>
            <input
              type='checkbox'
              id='same-company-tax'
              className='size-4 rounded border-slate-300 text-primary focus:ring-primary'
              checked={sameCompanyForTaxReport}
              onChange={(e) => setSameCompanyForTaxReport(e.target.checked)}
            />
            <label
              htmlFor='same-company-tax'
              className='text-sm font-medium text-slate-700 cursor-pointer'
            >
              Same company for tax report
            </label>
          </div>

          <TaxInvoiceSection
            control={control}
            sameCompanyForTaxReport={sameCompanyForTaxReport}
            isTaxInfoRequired={isTaxInfoRequired}
          />
        </div>

        {/* Test Method */}
        <RadioGroupController
          name='step3Option.testMethod'
          control={control}
          label='Test Method'
          required
          className='sm:flex-row sm:gap-4'
        >
          {testMethodOptions.map((option) => (
            <FieldLabel
              key={option.value}
              className='cla-field-value flex items-center cursor-pointer font-normal'
            >
              <RadioGroupItem value={option.value} />
              {option.label}
            </FieldLabel>
          ))}
        </RadioGroupController>

        {/* Remark */}
        <TextareaController
          name='step3Option.remark'
          control={control}
          label='Note'
          placeholder='Enter any remarks (max 1000 characters)'
          maxLength={1000}
          rows={6}
        />

        {/* Payment */}
        <RadioGroupController
          name='step3Option.payment'
          control={control}
          label='Payment'
          required
        >
          {paymentOptions.map((option) => (
            <FieldLabel
              key={option.value}
              className='cla-field-value flex items-center cursor-pointer font-normal'
            >
              <RadioGroupItem value={option.value} />
              {option.label}
            </FieldLabel>
          ))}
        </RadioGroupController>
      </div>
    </StepContainer>
  );
};
