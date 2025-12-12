"use client";

import { Form } from "@base-ui/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { startTransition, useCallback, useState } from "react";
import { useToastManager } from "../../components/base-ui-form/toast";
import { FormNavigation } from "../../components/central-lab-application-form/form-navigation";
import { addCentralLabApplication, validateStep } from "./action";
import { FormProvider } from "./context";
import { useFormStep } from "./hooks/use-form-step";
import { useFormStorage } from "./hooks/use-form-storage";
import type { CentralLabApplicationData } from "./schema";
import { Step1LabTestInformation } from "./steps/step1-lab-test-information";
import { Step2Sample } from "./steps/step2-sample";
import { Step3Option } from "./steps/step3-option";
import { Step4SummaryAndSubmit } from "./steps/step4-summary-and-submit";
import { getFormDataValue } from "./utils";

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

	const [errors, setErrors] = useState<Record<string, string>>({});
	const [isSubmitting, setIsSubmitting] = useState(false);

	/**
	 * Clear a specific error from the errors state
	 * Used by step components for real-time error clearing when user fixes an invalid field
	 */
	const clearError = useCallback((fieldName: string) => {
		setErrors((prev) => {
			if (!prev[fieldName]) return prev;
			const newErrors = { ...prev };
			delete newErrors[fieldName];
			return newErrors;
		});
	}, []);

	/**
	 * Handle Next button click - validates current step on server before proceeding
	 */
	const handleNext = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formDataToValidate = new FormData(event.currentTarget);

		// Clear previous errors
		setErrors({});

		startTransition(async () => {
			// Validate current step on server
			const result = await validateStep(currentStep, formDataToValidate);

			if (result.success) {
				// Save to storage - data is validated by server
				const data = getFormDataValue(formDataToValidate);
				updateFormData(data as Partial<CentralLabApplicationData>);
				nextStep();
			} else {
				// Set errors from server validation
				setErrors(result.errors || {});

				// Scroll to first error
				if (result.errors) {
					const firstErrorKey = Object.keys(result.errors)[0];
					const firstErrorElement = document.querySelector(
						`[name="${firstErrorKey}"]`,
					);
					if (firstErrorElement) {
						firstErrorElement.scrollIntoView({
							behavior: "smooth",
							block: "center",
						});
					}
				}

				toastManager.add({
					type: "error",
					description: result.message,
					data: result.errors,
				});
			}
		});
	};

	const handlePrevious = () => {
		setErrors({});
		prevStep();
	};

	/**
	 * Handle final Submit button click - submits entire form to server
	 */
	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formDataToSubmit = new FormData(event.currentTarget);

		// Clear previous errors
		setErrors({});
		setIsSubmitting(true);

		startTransition(async () => {
			const result = await addCentralLabApplication(null, formDataToSubmit);

			if (result.success) {
				clearStorage();
				toastManager.add({
					type: "success",
					description: result.message,
					data: result.data,
				});

				// Reset form and go to step 1
				event.currentTarget.reset();
				goToStep(1);
			} else {
				setErrors(result.errors || {});
				toastManager.add({
					type: "error",
					description: result.message,
					data: result.errors,
				});
			}

			setIsSubmitting(false);
		});
	};

	const handleStepClick = (step: number) => {
		if (step < currentStep) {
			goToStep(step);
			setErrors({});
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
		<FormProvider initialData={formData}>
			<div className="min-h-screen bg-gray-50 py-4 px-4 md:py-8 md:px-6">
				<div className="mx-auto max-w-4xl">
					{/* Header */}
					<div className="bg-white rounded-lg shadow-sm p-6 mb-6">
						<h1 className="text-2xl md:text-3xl font-bold text-primary mb-2">
							Central Lab Application Form
						</h1>
						<p className="text-sm text-gray-600">
							Please complete all required fields marked with an asterisk (*)
						</p>
					</div>

					{/* Navigation */}
					<div className="bg-white rounded-lg shadow-sm p-6 mb-6">
						<FormNavigation
							currentStep={currentStep}
							totalSteps={totalSteps}
							onStepClick={handleStepClick}
						/>
					</div>

					{/* Form */}
					<Form
						onSubmit={isLastStep ? handleSubmit : handleNext}
						className="bg-white rounded-lg shadow-sm p-6"
					>
						{/* Step Content */}
						<div className="mb-8">
							{currentStep === 1 && (
								<Step1LabTestInformation
									errors={errors}
									onClearError={clearError}
								/>
							)}
							{currentStep === 2 && <Step2Sample errors={errors} />}
							{currentStep === 3 && <Step3Option errors={errors} />}
							{currentStep === 4 && (
								<Step4SummaryAndSubmit
									formData={formData}
									errors={errors}
									onEditStep={goToStep}
									isSubmitting={isSubmitting}
								/>
							)}
						</div>

						{/* Navigation Buttons */}
						<div className="flex items-center justify-between pt-6 border-t border-gray-200">
							<button
								type="button"
								onClick={handlePrevious}
								disabled={isFirstStep}
								className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
							>
								<ArrowLeft className="size-4" />
								Previous
							</button>

							{!isLastStep ? (
								<button
									type="submit"
									className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
								>
									Next
									<ArrowRight className="size-4" />
								</button>
							) : null}
						</div>
					</Form>
				</div>
			</div>
		</FormProvider>
	);
};

export default CentralLabApplicationForm;
