"use client";

import { Field, Form } from "@base-ui-components/react";
import { useOptimistic, useState, useTransition } from "react";
import { ZodError } from "zod";
import { useToastManager } from "../base-ui-form/toast";
import { addRegistration } from "./action";
import { FormSection } from "./form-section";
import { type RegistrationData, registrationSchema } from "./schema";

/**
 * Utility to extract and structure form data
 */
function extractFormData(formData: FormData) {
	const category = formData.get("category") as string;
	const comments = formData.get("comments") as string;

	return {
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
}

/**
 * Utility to format Zod errors into a flat object
 */
function formatZodErrors(error: ZodError): Record<string, string> {
	const formattedErrors: Record<string, string> = {};
	error.issues.forEach((issue) => {
		if (issue.path.length > 0) {
			formattedErrors[issue.path.join(".")] = issue.message;
		}
	});
	return formattedErrors;
}

/**
 * Reusable error message component
 */
function ErrorMessage({ error }: { error?: string }) {
	if (!error) return null;
	return <span className="text-sm text-red-500">{error}</span>;
}

/**
 * Shared input field styles
 */
const INPUT_STYLES =
	"h-10 w-full rounded-md border border-gray-200 pl-3.5 text-base text-gray-900 focus:outline focus:outline-2 focus:-outline-offset-1 focus:outline-blue-800";
const SELECT_STYLES =
	"h-10 w-full rounded-md border border-gray-200 pl-3.5 pr-10 text-base text-gray-900 focus:outline-2 focus:-outline-offset-1 focus:outline-blue-800";
const TEXTAREA_STYLES =
	"w-full rounded-md border border-gray-200 p-3 text-base text-gray-900 focus:outline-2 focus:-outline-offset-1 focus:outline-blue-800";

export default function RegistrationForm() {
	const toastManager = useToastManager();
	const [isPending, startTransition] = useTransition();

	const [errors, setErrors] = useState<Record<string, string>>({});
	const [submissions, setSubmissions] = useState<RegistrationData[]>([]);

	// Optimistic state for showing immediate feedback
	const [optimisticSubmissions, addOptimisticSubmission] = useOptimistic(
		submissions,
		(currentSubmissions, newSubmission: RegistrationData) => {
			return [...currentSubmissions, newSubmission];
		},
	);

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const data = extractFormData(formData);

		try {
			// Client-side validation
			const validatedData = registrationSchema.parse(data);
			setErrors({});

			// Optimistically add the submission and show toast
			startTransition(() => {
				addOptimisticSubmission(validatedData);
				toastManager.add({
					type: "success",
					description: "Submitting your application...",
					data: validatedData,
				});
			});

			// Reset form immediately for better UX
			event.currentTarget.reset();

			// Submit to server and handle response
			startTransition(async () => {
				const result = await addRegistration(null, formData);

				// Update errors if validation failed
				setErrors(result.errors || {});

				// Update actual submissions list on success
				if (result.success && result.data) {
					const newData = result.data;
					setSubmissions((prev) => [...prev, newData]);
				}

				// Show final result toast
				toastManager.add({
					type: result.success ? "success" : "error",
					description: result.message,
					data: result.success ? result.data : result.errors,
				});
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
		}
	};

	return (
		<div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
			{/* Header */}
			<div className="border-b-2 border-primary pb-6 mb-8">
				<h1 className="text-3xl font-bold text-primary mb-2">
					Service Application Form
				</h1>
				<p className="text-muted-foreground">
					Please complete all required fields marked with an asterisk (*)
				</p>
				{optimisticSubmissions.length > 0 && (
					<p className="text-sm text-green-600 mt-2">
						{optimisticSubmissions.length} submission
						{optimisticSubmissions.length > 1 ? "s" : ""} processed
					</p>
				)}
			</div>
			<Form onSubmit={handleSubmit} className="space-y-8">
				{/* Personal Information Section */}
				<FormSection title="Personal Information">
					<Field.Root className="flex w-full flex-col items-start gap-1">
						<Field.Label className="text-sm font-medium text-gray-900">
							Full name *
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter your full name"
							name="fullName"
							className={INPUT_STYLES}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter your full name
						</Field.Error>
						<ErrorMessage error={errors.fullName} />
					</Field.Root>

					<Field.Root className="flex w-full flex-col items-start gap-1">
						<Field.Label className="text-sm font-medium text-gray-900">
							Email *
						</Field.Label>
						<Field.Control
							required
							type="email"
							placeholder="Enter your email address"
							name="email"
							className={INPUT_STYLES}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter your email
						</Field.Error>
						<Field.Error className="text-sm text-red-500" match="typeMismatch">
							Please enter a valid email address
						</Field.Error>
						<ErrorMessage error={errors.email} />
					</Field.Root>
				</FormSection>

				{/* Address Section */}
				<FormSection title="Address Information">
					<div className="grid grid-cols-1 gap-6">
						<Field.Root className="flex w-full flex-col items-start gap-1">
							<Field.Label className="text-sm font-medium text-gray-900">
								Street Address *
							</Field.Label>
							<Field.Control
								required
								placeholder="Enter street address"
								name="street"
								className={INPUT_STYLES}
							/>
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please enter your street address
							</Field.Error>
							<ErrorMessage error={errors["address.street"]} />
						</Field.Root>

						<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
							<Field.Root className="flex w-full flex-col items-start gap-1">
								<Field.Label className="text-sm font-medium text-gray-900">
									City *
								</Field.Label>
								<Field.Control
									required
									placeholder="Enter city"
									name="city"
									className={INPUT_STYLES}
								/>
								<Field.Error
									className="text-sm text-red-500"
									match="valueMissing"
								>
									Please enter your city
								</Field.Error>
								<ErrorMessage error={errors["address.city"]} />
							</Field.Root>

							<Field.Root className="flex w-full flex-col items-start gap-1">
								<Field.Label className="text-sm font-medium text-gray-900">
									Postal Code *
								</Field.Label>
								<Field.Control
									required
									placeholder="Enter postal code"
									name="postalCode"
									className={INPUT_STYLES}
								/>
								<Field.Error
									className="text-sm text-red-500"
									match="valueMissing"
								>
									Please enter your postal code
								</Field.Error>
								<ErrorMessage error={errors["address.postalCode"]} />
							</Field.Root>
						</div>
					</div>
				</FormSection>

				{/* Application Details Section */}
				<FormSection title="Application Details">
					<div className="grid grid-cols-1 gap-6">
						<Field.Root className="flex w-full flex-col items-start gap-1">
							<Field.Label className="text-sm font-medium text-gray-900">
								Application Type *
							</Field.Label>
							<Field.Control
								required
								name="applicationType"
								render={(props) => (
									<select {...props} className={SELECT_STYLES}>
										<option value="">Select application type</option>
										<option value="new">New Application</option>
										<option value="renewal">Renewal</option>
										<option value="replacement">Replacement</option>
									</select>
								)}
							/>
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please select an application type
							</Field.Error>
							<ErrorMessage
								error={errors["applicationDetail.applicationType"]}
							/>
						</Field.Root>

						<Field.Root className="flex w-full flex-col items-start gap-1">
							<Field.Label className="text-sm font-medium text-gray-900">
								Category
							</Field.Label>
							<Field.Control
								placeholder="Enter category (optional)"
								name="category"
								className={INPUT_STYLES}
							/>
							<ErrorMessage error={errors["applicationDetail.category"]} />
						</Field.Root>

						<Field.Root className="flex w-full flex-col items-start gap-1">
							<Field.Label className="text-sm font-medium text-gray-900">
								Processing Priority *
							</Field.Label>
							<Field.Control
								required
								name="processingPriority"
								render={(props) => (
									<select {...props} className={SELECT_STYLES}>
										<option value="">Select processing priority</option>
										<option value="standard">Standard</option>
										<option value="express">Express</option>
										<option value="urgent">Urgent</option>
									</select>
								)}
							/>
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please select a processing priority
							</Field.Error>
							<ErrorMessage
								error={errors["applicationDetail.processingPriority"]}
							/>
						</Field.Root>
					</div>
				</FormSection>

				{/* Additional Information */}
				<FormSection title="Additional Information">
					<Field.Root className="flex w-full flex-col items-start gap-1">
						<Field.Label className="text-sm font-medium text-gray-900">
							Comments
						</Field.Label>
						<Field.Control
							placeholder="Enter any additional comments (max 500 characters)"
							name="comments"
							render={(props) => (
								<textarea
									{...props}
									rows={4}
									maxLength={500}
									className={TEXTAREA_STYLES}
								/>
							)}
						/>
						<ErrorMessage error={errors.comments} />
					</Field.Root>
				</FormSection>

				{/* Submit Button */}
				<div className="flex justify-between pt-6 border-t border-border">
					<button
						type="reset"
						disabled={isPending}
						className="px-6 py-2 border-2 border-primary text-primary font-semibold rounded hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
					>
						Clear Form
					</button>
					<button
						type="submit"
						disabled={isPending}
						className="px-8 py-2 bg-primary text-primary-foreground font-semibold rounded hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
					>
						{isPending ? (
							<>
								<span className="inline-block w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
								Processing...
							</>
						) : (
							"Submit Application"
						)}
					</button>
				</div>
			</Form>
		</div>
	);
}
