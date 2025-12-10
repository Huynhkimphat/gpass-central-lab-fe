"use server";

import type { ZodError } from "zod";

import { type RegistrationData, registrationSchema } from "./schema";

export interface RegistrationResponse {
	success: boolean;
	message: string;
	data?: RegistrationData;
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
export async function addRegistration(
	_: unknown,
	formData: FormData,
): Promise<RegistrationResponse> {
	try {
		// Extract and structure form data
		const category = formData.get("category") as string;
		const comments = formData.get("comments") as string;

		const rawData = {
			fullName: formData.get("fullName") as string,
			email: formData.get("email") as string,
			address: {
				street: formData.get("street") as string,
				city: formData.get("city") as string,
				postalCode: formData.get("postalCode") as string,
			},
			applicationDetail: {
				applicationType: formData.get("applicationType") as string,
				category: category || undefined,
				processingPriority: formData.get("processingPriority") as string,
			},
			comments: comments || undefined,
		};

		// Validate data against schema
		const validatedData = registrationSchema.parse(rawData);

		// TODO: Implement actual registration logic here
		// Example: Save to database, send email confirmation, etc.
		console.log("✅ Registration validated:", validatedData);

		// Simulate async operation (e.g., database save)
		await new Promise((resolve) => setTimeout(resolve, 500));

		// TODO: Replace with actual API call or database operation
		// const result = await saveToDatabase(validatedData);

		return {
			success: true,
			message: "Registration submitted successfully!",
			data: validatedData,
		};
	} catch (error) {
		console.error("❌ Registration error:", error);

		// Handle Zod validation errors
		if (error && typeof error === "object" && "issues" in error) {
			const zodError = error as ZodError;
			const formattedErrors: { [key: string]: string } = {};

			zodError.issues.forEach((issue) => {
				if (issue.path && issue.path.length > 0) {
					const path = issue.path.join(".");
					formattedErrors[path] = issue.message;
				}
			});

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
