"use server";

import type { ZodError } from "zod";

import {
	type CentralLabApplicationData,
	centralLabApplicationSchema,
} from "./schema";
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
 * Server action to handle registration form submission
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
