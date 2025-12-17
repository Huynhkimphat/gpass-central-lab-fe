"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { FormProvider } from "@/body/central-lab-application-form/context";
import { useFormStep } from "@/body/central-lab-application-form/hooks/use-form-step";
import { useFormStorage } from "@/body/central-lab-application-form/hooks/use-form-storage";
import {
	type CentralLabApplicationData,
	centralLabApplicationSchema,
} from "@/body/central-lab-application-form/schema";
import { Step1LabTestInformation } from "@/body/central-lab-application-form/steps/step1-lab-test-information";
import { Step2Sample } from "@/body/central-lab-application-form/steps/step2-sample";
import { Step3Option } from "@/body/central-lab-application-form/steps/step3-option";
import { Step4SummaryAndSubmit } from "@/body/central-lab-application-form/steps/step4-summary-and-submit";
import { useToastManager } from "@/components/base-ui-form/toast";
import { CentralLabForm } from "@/components/central-lab-application-form/form";
import { FormNavigation } from "@/components/central-lab-application-form/form-navigation";

const CentralLabApplicationForm = () => {
	const toastManager = useToastManager();
	const {
		currentStep,
		totalSteps,
		goToStep,
		nextStep,
		prevStep,
		isFirstStep,
		isLastStep,
	} = useFormStep();
	const { formData, isLoaded, updateFormData, clearStorage } = useFormStorage();

	// Initialize react-hook-form with Zod resolver
	const methods = useForm<CentralLabApplicationData>({
		resolver: zodResolver(centralLabApplicationSchema),
		mode: "onChange",
		defaultValues: {
			step1LabTestInformation: {
				centralLabBranch: "bangkok",
				companyNameEn: "",
				companyNameTh: "",
				companyAddressEn: "",
				companyAddressTh: "",
				taxCompanyName: "",
				taxCompanyAddress: "",
				taxIdentificationNumber: "",
				branchName: "",
				requiredReportIn: [],
				originalTRTransfer: false,
				byPost: "report-address",
				byPostAddress: "",
				trInform: "email",
				contactPersonName: "",
				contactPersonPotision: "",
				contactPersonTel: "",
				contactPersonFax: "",
				contactPersonMobile: "",
				contactPersonLineId: "",
				contactPersonEmail: "",
			},
			step2Sample: {
				objectives: "thai-fda-submit",
				objectivesOther: "",
				moreInformation: "show-standard-limitation",
				standardLimitation: "",
				containerAfterTested: "sample-return",
				temperatureAtSampleReceived: "room",
				sampleDeliveryMeans: "clt-staff-pickup",
				sampleDeliveryMeansOther: "",
				sampleList: [
					{
						sampleName: "",
						customerCode: "",
						quantityPerContainer: 1,
						containerUnit: "",
						totalContainer: 1,
						sampleCondition: "normal",
						testItem: "",
					},
				],
			},
			step3Option: {
				testMethod: "lab",
				remark: "",
				payment: "cash",
			},
			step4SummaryAndSubmit: {
				sendBy: "",
			},
			...formData,
		},
	});

	const {
		handleSubmit,
		trigger,
		getValues,
		reset,
		formState: { isSubmitting },
	} = methods;

	// Use ref to track if initial data has been loaded
	const isInitializedRef = useRef(false);

	// Sync form data with localStorage only on mount
	useEffect(() => {
		if (
			isLoaded &&
			!isInitializedRef.current &&
			formData &&
			Object.keys(formData).length > 0
		) {
			reset(formData);
			isInitializedRef.current = true;
		}
	}, [isLoaded, formData, reset]);

	// Save form data to localStorage on change (debounced)
	useEffect(() => {
		let timeoutId: NodeJS.Timeout;
		const subscription = methods.watch((value) => {
			// Only save if form has been initialized
			if (isInitializedRef.current) {
				// Debounce the update to avoid infinite loops
				clearTimeout(timeoutId);
				timeoutId = setTimeout(() => {
					updateFormData(value as Partial<CentralLabApplicationData>);
				}, 300);
			}
		});
		return () => {
			clearTimeout(timeoutId);
			subscription.unsubscribe();
		};
	}, [methods, updateFormData]);

	/**
	 * Handle Next button click - validates current step before proceeding
	 */
	const handleNext = async () => {
		// Get the current step's field names to validate
		const stepFieldMap: Record<number, string[]> = {
			1: ["step1LabTestInformation"],
			2: ["step2Sample"],
			3: ["step3Option"],
			4: ["step4SummaryAndSubmit"],
		};

		const fieldsToValidate = stepFieldMap[
			currentStep
		] as (keyof CentralLabApplicationData)[];

		// Trigger validation for current step fields
		const isValid = await trigger(fieldsToValidate);

		if (isValid) {
			// Save current step data
			const currentData = getValues();
			updateFormData(currentData);
			nextStep();
		} else {
			// Scroll to first error field for better UX
			// Use setTimeout to ensure DOM has updated with error states
			setTimeout(() => {
				const firstErrorElement = document.querySelector(
					'[data-invalid="true"], .text-red-800, [data-error-fallback="true"]',
				);

				if (firstErrorElement) {
					firstErrorElement.scrollIntoView({
						behavior: "smooth",
						block: "center",
					});
				}
			}, 100);
		}
	};

	const handlePrevious = () => {
		prevStep();
	};

	/**
	 * Handle final Submit button click - submits entire form
	 */
	const onSubmit = async (data: CentralLabApplicationData) => {
		try {
			// Simulate async operation (e.g., API call)
			// remove this, call server action to submit the form
			await new Promise((resolve) => setTimeout(resolve, 2000));

			console.log("✅ Central Lab Application validated:", data);

			clearStorage();
			toastManager.add({
				type: "success",
				description: "Central Lab Application submitted successfully!",
			});

			// Reset form and go to step 1
			reset();
			goToStep(1);
		} catch (error) {
			console.error("❌ Central Lab Application error:", error);

			toastManager.add({
				type: "error",
				description:
					error instanceof Error
						? error.message
						: "An unexpected error occurred. Please try again.",
			});
		}
	};

	const handleStepClick = (step: number) => {
		if (step < currentStep) {
			goToStep(step);
		}
	};

	if (!isLoaded) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
					<p className="mt-4 text-gray-600">Loading...</p>
				</div>
			</div>
		);
	}

	return (
		<FormProvider methods={methods}>
			<div className="min-h-screen bg-gray-50 py-4 px-4 md:py-8 md:px-6">
				<div className="mx-auto max-w-4xl">
					{/* Header */}
					<div className="bg-white rounded-lg shadow-sm p-5 md:p-6 mb-6">
						<h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
							Central Lab Application Form
						</h1>
						<p className="text-base text-gray-600">
							Please complete all required fields marked with an asterisk
							<span className="text-red-500 ml-1">*</span>
						</p>
					</div>

					{/* Navigation */}
					<div className="bg-white rounded-lg shadow-sm p-5 md:p-6 mb-6">
						<FormNavigation
							currentStep={currentStep}
							totalSteps={totalSteps}
							onStepClick={handleStepClick}
						/>
					</div>

					{/* Form */}
					<CentralLabForm
						onSubmit={
							isLastStep
								? handleSubmit(onSubmit)
								: (e) => {
										e.preventDefault();
										handleNext();
									}
						}
						currentStep={currentStep}
						totalSteps={totalSteps}
						isFirstStep={isFirstStep}
						isLastStep={isLastStep}
						onStepClick={handleStepClick}
						onPrevious={handlePrevious}
						onNext={handleNext}
						isSubmitting={isSubmitting}
						className="bg-white rounded-lg shadow-sm p-5 md:p-6"
					>
						<CentralLabForm.Content>
							{currentStep === 1 && <Step1LabTestInformation />}
							{currentStep === 2 && <Step2Sample />}
							{currentStep === 3 && <Step3Option />}
							{currentStep === 4 && (
								<Step4SummaryAndSubmit onEditStep={goToStep} />
							)}
						</CentralLabForm.Content>

						<CentralLabForm.Actions />
					</CentralLabForm>
				</div>
			</div>
		</FormProvider>
	);
};

export default CentralLabApplicationForm;
