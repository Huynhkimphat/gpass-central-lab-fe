"use client";

import { Field, Form } from "@base-ui-components/react";
import { startTransition, useOptimistic, useState } from "react";
import { ZodError } from "zod";
import { formatZodErrors } from "@/lib/zod";
import { useToastManager } from "../../components/base-ui-form/toast";
import ErrorMessageForm from "../../components/ErrorMessageForm";
import { FormSection } from "../../components/FormSection";
import FormSubmit from "../../components/FormSubmit";
import { addRegistration } from "./action";
import type { RegistrationData } from "./schema";
import { registrationSchema } from "./schema";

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

	const [errors, setErrors] = useState<Record<string, string>>({});
	const [submissions, setSubmissions] = useState<RegistrationData[]>([]);

	const [optimisticSubmissions, addOptimisticSubmission] = useOptimistic(
		submissions,
		(currentSubmissions, newSubmission: RegistrationData) => {
			return [...currentSubmissions, newSubmission];
		},
	);

	const validateAndClearError = (fieldName: string, value: string) => {
		setErrors((prev) => {
			// If no error exists for this field, don't update state
			if (!prev[fieldName]) return prev;

			// Validate just this field to check if it's now valid
			try {
				if (fieldName === "fullName") {
					registrationSchema.shape.fullName.parse(value);
				} else if (fieldName === "email") {
					registrationSchema.shape.email.parse(value);
				} else if (fieldName === "address.street") {
					registrationSchema.shape.address.shape.street.parse(value);
				} else if (fieldName === "address.city") {
					registrationSchema.shape.address.shape.city.parse(value);
				} else if (fieldName === "address.postalCode") {
					registrationSchema.shape.address.shape.postalCode.parse(value);
				} else if (fieldName === "applicationDetail.applicationType") {
					registrationSchema.shape.applicationDetail.shape.applicationType.parse(
						value,
					);
				} else if (fieldName === "applicationDetail.category") {
					registrationSchema.shape.applicationDetail.shape.category.parse(
						value,
					);
				} else if (fieldName === "applicationDetail.processingPriority") {
					registrationSchema.shape.applicationDetail.shape.processingPriority.parse(
						value,
					);
				} else if (fieldName === "comments") {
					registrationSchema.shape.comments.parse(value);
				}

				/**
				 * other approach with clean but deep understand
				 * 
				 * // e.g., "address.street" -> ["address", "street"]
				const pathParts = fieldName.split(".");
				let schema: any = registrationSchema.shape;

				// Traverse the schema path dynamically
				for (const part of pathParts) {
					schema = schema[part];
					// If schema is a Zod object, go into its shape
					if (schema?.shape) {
						schema = schema.shape;
					}
				}

				// Validate the value with the found schema
				schema.parse(value);
				 */

				// Validation passed! Clear the error
				const newErrors = { ...prev };
				delete newErrors[fieldName];
				return newErrors;
			} catch {
				// Validation failed, keep the error
				return prev;
			}
		});
	};

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formElement = event.currentTarget;
		const formData = new FormData(formElement);

		// Clear previous errors
		setErrors({});

		startTransition(async () => {
			const result = await addRegistration(null, formData);

			if (result.success && result.data) {
				// Add optimistic submission (shows immediately)
				addOptimisticSubmission(result.data);
				setSubmissions((prev) => [...prev, result.data as RegistrationData]);
				formElement.reset();
			} else {
				setErrors(result.errors || {});
			}

			toastManager.add({
				type: result.success ? "success" : "error",
				description: result.message,
				data: result.success ? result.data : result.errors,
			});
		});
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
							{...(errors.fullName && {
								onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
									validateAndClearError("fullName", e.target.value),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter your full name
						</Field.Error>
						<ErrorMessageForm error={errors.fullName} />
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
							{...(errors.email && {
								onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
									validateAndClearError("email", e.target.value),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter your email
						</Field.Error>
						<ErrorMessageForm error={errors.email} />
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
								{...(errors["address.street"] && {
									onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
										validateAndClearError("address.street", e.target.value),
								})}
							/>
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please enter your street address
							</Field.Error>
							<ErrorMessageForm error={errors["address.street"]} />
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
									{...(errors["address.city"] && {
										onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
											validateAndClearError("address.city", e.target.value),
									})}
								/>
								<Field.Error
									className="text-sm text-red-500"
									match="valueMissing"
								>
									Please enter your city
								</Field.Error>
								<ErrorMessageForm error={errors["address.city"]} />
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
									{...(errors["address.postalCode"] && {
										onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
											validateAndClearError(
												"address.postalCode",
												e.target.value,
											),
									})}
								/>
								<Field.Error
									className="text-sm text-red-500"
									match="valueMissing"
								>
									Please enter your postal code
								</Field.Error>
								<ErrorMessageForm error={errors["address.postalCode"]} />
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
									<select
										{...props}
										className={SELECT_STYLES}
										onChange={
											errors["applicationDetail.applicationType"]
												? (e) => {
														props.onChange?.(e);
														validateAndClearError(
															"applicationDetail.applicationType",
															e.target.value,
														);
													}
												: props.onChange
										}
									>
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
							<ErrorMessageForm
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
								{...(errors["applicationDetail.category"] && {
									onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
										validateAndClearError(
											"applicationDetail.category",
											e.target.value,
										),
								})}
							/>
							<ErrorMessageForm error={errors["applicationDetail.category"]} />
						</Field.Root>

						<Field.Root className="flex w-full flex-col items-start gap-1">
							<Field.Label className="text-sm font-medium text-gray-900">
								Processing Priority *
							</Field.Label>
							<Field.Control
								required
								name="processingPriority"
								render={(props) => (
									<select
										{...props}
										className={SELECT_STYLES}
										onChange={
											errors["applicationDetail.processingPriority"]
												? (e) => {
														props.onChange?.(e);
														validateAndClearError(
															"applicationDetail.processingPriority",
															e.target.value,
														);
													}
												: props.onChange
										}
									>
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
							<ErrorMessageForm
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
									onChange={
										errors.comments
											? (e) => {
													props.onChange?.(e);
													validateAndClearError("comments", e.target.value);
												}
											: props.onChange
									}
								/>
							)}
						/>
						<ErrorMessageForm error={errors.comments} />
					</Field.Root>
				</FormSection>

				{/* Submit Button */}
				<FormSubmit />
			</Form>
		</div>
	);
}
