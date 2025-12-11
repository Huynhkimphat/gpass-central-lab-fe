"use client";

import { Form } from "@base-ui-components/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { startTransition, useState } from "react";
import { ZodError } from "zod";
import { formatZodErrors } from "@/lib/zod";
import { useToastManager } from "../../components/base-ui-form/toast";
import { FormNavigation } from "../../components/central-lab-application-form/form-navigation";
import { addCentralLabApplication } from "./action";
import { FormProvider } from "./context";
import { useFormStep } from "./hooks/use-form-step";
import { useFormStorage } from "./hooks/use-form-storage";
import {
	type CentralLabApplicationData,
	centralLabApplicationSchema,
} from "./schema";
import { Step1LabTestInformation } from "./steps/step1-lab-test-information";
import { step1LabTestInformationSchema } from "./steps/step1-lab-test-information/schema";
import { Step2Sample } from "./steps/step2-sample";
import { step2SampleSchema } from "./steps/step2-sample/schema";
import { Step3Option } from "./steps/step3-option";
import { step3OptionSchema } from "./steps/step3-option/schema";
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

	// Validate current step before navigation
	const validateCurrentStep = (formDataToValidate: FormData) => {
		try {
			const data = getFormDataValue(formDataToValidate);

			switch (currentStep) {
				case 1:
					step1LabTestInformationSchema.parse(data.step1LabTestInformation);
					break;
				case 2:
					step2SampleSchema.parse(data.step2Sample);
					break;
				case 3:
					step3OptionSchema.parse(data.step3Option);
					break;
				default:
					break;
			}

			setErrors({});
			return true;
		} catch (error) {
			if (error instanceof ZodError) {
				const formattedErrors = formatZodErrors(error);
				setErrors(formattedErrors);

				// Scroll to first error
				const firstErrorKey = Object.keys(formattedErrors)[0];
				const firstErrorElement = document.querySelector(
					`[name="${firstErrorKey}"]`,
				);
				if (firstErrorElement) {
					firstErrorElement.scrollIntoView({
						behavior: "smooth",
						block: "center",
					});
				}

				toastManager.add({
					type: "error",
					description: "Please fix the errors in the form",
					data: formattedErrors,
				});
			}
			return false;
		}
	};

	const handleNext = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formDataToValidate = new FormData(event.currentTarget);

		if (validateCurrentStep(formDataToValidate)) {
			// Save to storage
			const data = getFormDataValue(formDataToValidate);
			updateFormData(data);
			nextStep();
		}
	};

	const handlePrevious = () => {
		setErrors({});
		prevStep();
	};

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formDataToSubmit = new FormData(event.currentTarget);

		try {
			const data = getFormDataValue(formDataToSubmit);
			const validatedData = centralLabApplicationSchema.parse(data);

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
		} catch (error) {
			if (error instanceof ZodError) {
				const formattedErrors = formatZodErrors(error);
				setErrors(formattedErrors);

				toastManager.add({
					type: "error",
					description: "Please fix the errors in the form",
					data: formattedErrors,
				});
			}
			setIsSubmitting(false);
		}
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
							{currentStep === 1 && <Step1LabTestInformation errors={errors} />}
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
