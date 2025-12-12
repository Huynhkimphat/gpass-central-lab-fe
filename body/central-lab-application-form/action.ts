"use server";

import type { ZodError } from "zod";

import {
	type CentralLabApplicationData,
	centralLabApplicationSchema,
} from "./schema";
import { step1LabTestInformationSchema } from "./steps/step1-lab-test-information/schema";
import { step2SampleSchema } from "./steps/step2-sample/schema";
import { step3OptionSchema } from "./steps/step3-option/schema";
import { getFormDataValue } from "./utils";

export interface CentralLabApplicationResponse {
	success: boolean;
	message: string;
	data?: CentralLabApplicationData;
	errors?: {
		[key: string]: string;
	};
}

/**
 * Server action to validate a specific step of the form
 * @param step - The step number to validate (1, 2, 3)
 * @param formData - Form data from the client
 * @returns Validation response with success/error status
 */
export async function validateStep(
	step: number,
	formData: FormData,
): Promise<CentralLabApplicationResponse> {
	try {
		const rawData = getFormDataValue(formData);

		// Validate the specific step
		switch (step) {
			case 1:
				step1LabTestInformationSchema.parse(rawData.step1LabTestInformation);
				break;
			case 2:
				step2SampleSchema.parse(rawData.step2Sample);
				break;
			case 3:
				step3OptionSchema.parse(rawData.step3Option);
				break;
			default:
				throw new Error(`Invalid step: ${step}`);
		}

		console.log(`✅ Step ${step} validated successfully`);

		return {
			success: true,
			message: `Step ${step} validated successfully`,
		};
	} catch (error) {
		console.error(`❌ Step ${step} validation error:`, error);

		// Handle Zod validation errors
		if (error && typeof error === "object" && "issues" in error) {
			const zodError = error as ZodError;
			const { formatZodErrors } = await import("../../lib/zod");
			const formattedErrors = formatZodErrors(zodError);

			return {
				success: false,
				message: "Validation failed. Please check your inputs.",
				errors: formattedErrors,
			};
		}

		// Handle other errors
		return {
			success: false,
			message:
				error instanceof Error
					? error.message
					: "An unexpected error occurred. Please try again.",
		};
	}
}

/**
 * Server action to handle final form submission
 * @param _ - Previous state (unused)
 * @param formData - Form data from the client
 * @returns Registration response with success/error status
 */
export async function addCentralLabApplication(
	_: unknown,
	formData: FormData,
): Promise<CentralLabApplicationResponse> {
	try {
		const rawData = getFormDataValue(formData);
		const validatedData = centralLabApplicationSchema.parse(rawData);

		// Simulate async operation (e.g., database save)
		await new Promise((resolve) => setTimeout(resolve, 3000));
		// const result = await saveToDatabase(validatedData);

		console.log("✅ Central Lab Application validated:", validatedData);

		return {
			success: true,
			message: "Central Lab Application submitted successfully!",
			data: validatedData,
		};
	} catch (error) {
		console.error("❌ Central Lab Application error:", error);

		// Handle Zod validation errors
		if (error && typeof error === "object" && "issues" in error) {
			const zodError = error as ZodError;
			const { formatZodErrors } = await import("../../lib/zod");
			const formattedErrors = formatZodErrors(zodError);

			return {
				success: false,
				message: "Validation failed. Please check your inputs.",
				errors: formattedErrors,
			};
		}

		// Handle other errors
		return {
			success: false,
			message:
				error instanceof Error
					? error.message
					: "An unexpected error occurred. Please try again.",
		};
	}
}
