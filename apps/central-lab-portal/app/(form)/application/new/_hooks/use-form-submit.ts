import { useOptimistic, useState, useTransition } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { submitCentralLabApplication } from '@/app/actions/application-new';
import { AUTO_FILLED } from '@/lib/constants';

import {
  type CentralLabApplicationData,
  centralLabApplicationDefaultValues,
  centralLabApplicationSchema,
} from '../_lib/schema';
import { useFormStep } from './use-form-step';
import { useFormStorage } from './use-form-storage';

/**
 * Strips the AUTO_FILLED suffix from all string fields in an object
 */
export const stripAutoFilled = (data: any): any => {
  if (typeof data === 'string') {
    return data
      .replace(
        new RegExp(`\\s*${AUTO_FILLED.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`),
        ''
      )
      .trim();
  }

  if (Array.isArray(data)) {
    return data.map(stripAutoFilled);
  }

  if (data !== null && typeof data === 'object') {
    const stripped: any = {};
    for (const key in data) {
      stripped[key] = stripAutoFilled(data[key]);
    }
    return stripped;
  }

  return data;
};

export const useFormSubmit = () => {
  const [isPending, startTransition] = useTransition();
  const {
    currentStep,
    totalSteps,
    goToStep,
    nextStep,
    prevStep,
    isFirstStep,
    isLastStep,
  } = useFormStep();
  const { formData, updateFormData, clearStorage } = useFormStorage();

  const [submissions, setSubmissions] = useState<CentralLabApplicationData[]>([]);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [isTrackingInfoDialogOpen, setIsTrackingInfoDialogOpen] = useState(false);
  const [trackingId, setTrackingId] = useState('');
  const [applicationId, setApplicationId] = useState('');
  const [pendingData, setPendingData] = useState<CentralLabApplicationData | null>(null);
  const [submittedData, setSubmittedData] = useState<CentralLabApplicationData | null>(
    null
  );
  const [optimisticSubmissions, addOptimisticSubmission] = useOptimistic(
    submissions,
    (current, next: CentralLabApplicationData) => [...current, next]
  );

  const methods = useForm<CentralLabApplicationData>({
    resolver: zodResolver(centralLabApplicationSchema),
    mode: 'onChange',
    defaultValues: { ...centralLabApplicationDefaultValues, ...formData },
  });

  const { reset, trigger, getValues, handleSubmit } = methods;

  /**
   * Handle form change - saves data to storage on user interaction
   */
  const handleFormChange = () => {
    const currentData = getValues();
    updateFormData(currentData);
  };

  /**
   * Handle Next button click - validates current step before proceeding
   */
  const handleNext = async () => {
    const stepFieldMap: Record<number, string[]> = {
      1: ['step1ServiceSelection'],
      2: ['step2ApplicantInformation'],
      3: ['step3Sample'],
      4: ['step4SummaryAndSubmit'],
    };

    const fieldsToValidate = stepFieldMap[
      currentStep
    ] as (keyof CentralLabApplicationData)[];
    const isValid = await trigger(fieldsToValidate);

    if (isValid) {
      handleFormChange();
      nextStep();
    } else {
      setTimeout(() => {
        const errorEl = document.querySelector('[data-invalid="true"], .text-red-800');
        errorEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  const cleanupAfterSubmission = (applicationId?: string) => {
    startTransition(() => {
      clearStorage();
      reset();
      goToStep(1);
      toast.success('Application submitted successfully', {
        duration: 10000,
      });
    });
  };

  const onSubmit = async (data: CentralLabApplicationData) => {
    setPendingData(data);
    setIsPaymentDialogOpen(true);
  };

  const handlePaymentSuccess = async () => {
    if (!pendingData) return;

    const strippedData = stripAutoFilled(pendingData);

    startTransition(async () => {
      addOptimisticSubmission(strippedData);
      const result = await submitCentralLabApplication(strippedData);
      if (result.success && result.data) {
        const validatedData = result.data.validatedData as CentralLabApplicationData;
        setSubmissions((prev) => [...prev, validatedData]);
        setSubmittedData(validatedData);
        setApplicationId(result.id ?? '');
        setTrackingId(result.applicationNumber ?? 'BK69/02187');
        cleanupAfterSubmission(result.id);
        setIsPaymentDialogOpen(false);
        setIsTrackingInfoDialogOpen(true);
        setPendingData(null);
      } else {
        setIsPaymentDialogOpen(false);
        toast.error(result.message || 'Submission failed. Please try again.');
      }
    });
  };

  return {
    currentStep,
    totalSteps,
    isFirstStep,
    isLastStep,
    goToStep,
    nextStep,
    prevStep,
    methods,
    optimisticSubmissions,
    handleNext,
    handleFormChange,
    isSubmitting: isPending || methods.formState.isSubmitting,
    onSubmit: handleSubmit(onSubmit),
    isPaymentDialogOpen,
    setIsPaymentDialogOpen,
    isTrackingInfoDialogOpen,
    setIsTrackingInfoDialogOpen,
    trackingId,
    applicationId,
    handlePaymentSuccess,
    pendingData,
    submittedData,
  };
};
