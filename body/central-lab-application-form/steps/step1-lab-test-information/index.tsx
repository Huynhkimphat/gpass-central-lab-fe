"use client";

import { Field } from "@base-ui/react";
import { useCallback, useState } from "react";
import z from "zod";
import * as Checkbox from "@/components/base-ui-form/checkbox";
import { CheckboxGroup } from "@/components/base-ui-form/checkbox-group";
import { CollapsibleSection } from "@/components/base-ui-form/collapsible-section";
import * as Radio from "@/components/base-ui-form/radio";
import { RadioGroup } from "@/components/base-ui-form/radio-group";
import ErrorMessageForm from "@/components/ErrorMessageForm";
import { FormGrid } from "@/components/form-grid";
import { StepContainer } from "../../../../components/central-lab-application-form/step-container";

const INPUT_STYLES =
	"h-10 w-full rounded-md border border-gray-200 pl-3.5 text-base text-gray-900 focus:outline focus:outline-2 focus:-outline-offset-1 focus:outline-blue-800";

interface Step1Props {
	errors?: Record<string, string>;
	onClearError?: (fieldName: string) => void;
}

const centralLabBranchOptions = [
	{ value: "bangkok", label: "Bangkok Branch" },
	{ value: "chiang-mai", label: "Chiang Mai Branch" },
	{ value: "khon-kaen", label: "Khon Kaen Branch" },
	{ value: "songkhla", label: "Songkhla Branch" },
	{ value: "chachoengsao", label: "Chachoengsao Branch" },
	{ value: "samut-sakhon", label: "Samut Sakhon Branch" },
];

/**
 * Get the error key for a field in step 1
 * Converts field name to full path for error lookup
 */
const getErrorKey = (fieldName: string): string => {
	return fieldName;
	// return `step1LabTestInformation.${fieldName}`;
};

/**
 * Simple field validation schemas for real-time error clearing
 * We define these separately because the main schema uses refinements that require all fields
 */
const fieldValidationSchemas: Record<string, z.ZodTypeAny> = {
	centralLabBranch: z.enum([
		"bangkok",
		"chiang-mai",
		"khon-kaen",
		"songkhla",
		"chachoengsao",
		"samut-sakhon",
	]),
	companyNameTh: z.string().trim().min(1),
	companyNameEn: z.string().trim().min(1),
	companyAddressTh: z.string().trim().min(1),
	companyAddressEn: z.string().trim().min(1),
	taxCompanyName: z.string().trim().min(1),
	taxCompanyAddress: z.string().trim().min(1),
	taxIdentificationNumber: z.string().regex(/^[0-9]{13}$/),
	branchName: z.string().trim().min(1),
	byPost: z.enum(["report-address", "invoice-address", "other"]),
	byPostAddress: z.string().trim().min(1),
	trInform: z.enum(["email", "fax", "line"]),
	contactPersonName: z.string().trim().min(1),
	contactPersonTel: z.string().trim().min(1),
	contactPersonFax: z.string().trim().min(1),
	contactPersonMobile: z.string().trim().min(1).optional().or(z.literal("")),
	contactPersonLineId: z.string().trim().min(1),
	contactPersonEmail: z.string().email().or(z.literal("")),
};

/**
 * Validate a single field value against its schema definition
 * Returns true if valid, false if invalid
 */
const validateFieldValue = (fieldName: string, value: unknown): boolean => {
	try {
		const fieldSchema = fieldValidationSchemas[fieldName];

		if (!fieldSchema) return true; // Field not in validation map, assume valid

		fieldSchema.parse(value);
		return true;
	} catch {
		return false;
	}
};

export const Step1LabTestInformation = ({
	errors = {},
	onClearError,
}: Step1Props) => {
	const [byPost, setByPost] = useState<string>("");
	const [trInform, setTrInform] = useState<string>("");

	/**
	 * Handle input change for text fields
	 * Clears error if the field was invalid and now passes validation
	 */
	const handleInputChange = useCallback(
		(fieldName: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
			const errorKey = getErrorKey(fieldName);
			if (!errors[errorKey] || !onClearError) return;

			const value = e.target.value;
			if (validateFieldValue(fieldName, value)) {
				onClearError(errorKey);
			}
		},
		[errors, onClearError],
	);

	/**
	 * Handle radio group change
	 * Clears error when a value is selected
	 */
	const handleRadioChange = useCallback(
		(fieldName: string) => (value: unknown) => {
			const errorKey = getErrorKey(fieldName);
			if (errors[errorKey] && onClearError && value) {
				onClearError(errorKey);
			}
		},
		[errors, onClearError],
	);

	/**
	 * Handle checkbox group change
	 * Clears error when at least one checkbox is checked
	 */
	const handleCheckboxChange = useCallback(
		(
			fieldName: string,
			currentChecked: boolean,
			otherCheckboxesChecked: boolean,
		) => {
			const errorKey = getErrorKey(fieldName);
			if (!errors[errorKey] || !onClearError) return;

			// If this checkbox is being checked OR there are other checkboxes checked, clear error
			if (currentChecked || otherCheckboxesChecked) {
				onClearError(errorKey);
			}
		},
		[errors, onClearError],
	);

	/**
	 * Track checkbox state for requiredReportIn
	 */
	const [requiredReportInChecked, setRequiredReportInChecked] = useState({
		th: false,
		en: false,
	});

	const handleRequiredReportInChange =
		(lang: "th" | "en") => (checked: boolean) => {
			const newState = { ...requiredReportInChecked, [lang]: checked };
			setRequiredReportInChecked(newState);

			const otherLang = lang === "th" ? "en" : "th";
			handleCheckboxChange("requiredReportIn", checked, newState[otherLang]);
		};

	console.log("rs errror: ", errors);

	return (
		<StepContainer
			title="Lab Test Information"
			description="Please provide your laboratory test information"
		>
			{/* Central Lab Selection */}
			<CollapsibleSection title="Central Lab" defaultOpen>
				<Field.Root name="step1LabTestInformation.centralLabBranch">
					<Field.Label className="text-sm font-medium text-gray-900">
						Select Central Lab <span className="text-red-500">*</span>
					</Field.Label>
					<RadioGroup
						name="step1LabTestInformation.centralLabBranch"
						required
						className="md:grid md:grid-cols-2 md:gap-x-4"
						defaultValue={centralLabBranchOptions[0].value}
						onValueChange={handleRadioChange("centralLabBranch")}
					>
						{centralLabBranchOptions.map((option) => (
							<Field.Label
								key={option.value}
								className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer"
							>
								<Radio.Root value={option.value}>
									<Radio.Indicator />
								</Radio.Root>
								{option.label}
							</Field.Label>
						))}
					</RadioGroup>
					<Field.Error className="text-sm text-red-500" match="valueMissing">
						Please select a Central Lab
					</Field.Error>
					<ErrorMessageForm error={errors[getErrorKey("centralLabBranch")]} />
				</Field.Root>
			</CollapsibleSection>

			{/* Company Information for Test Report */}
			<CollapsibleSection title="For Test Report" defaultOpen>
				<FormGrid columns={2}>
					<Field.Root name="step1LabTestInformation.companyNameTh">
						<Field.Label className="text-sm font-medium text-gray-900">
							Company Name (Thai) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter company name in Thai"
							className={INPUT_STYLES}
							{...(errors[getErrorKey("companyNameTh")] && {
								onChange: handleInputChange("companyNameTh"),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter company name in Thai
						</Field.Error>
						<ErrorMessageForm error={errors[getErrorKey("companyNameTh")]} />
					</Field.Root>

					<Field.Root name="step1LabTestInformation.companyNameEn">
						<Field.Label className="text-sm font-medium text-gray-900">
							Company Name (English) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter company name in English"
							className={INPUT_STYLES}
							{...(errors[getErrorKey("companyNameEn")] && {
								onChange: handleInputChange("companyNameEn"),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter company name in English
						</Field.Error>
						<ErrorMessageForm error={errors[getErrorKey("companyNameEn")]} />
					</Field.Root>

					<Field.Root name="step1LabTestInformation.companyAddressTh">
						<Field.Label className="text-sm font-medium text-gray-900">
							Company Address (Thai) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter company address in Thai"
							className={INPUT_STYLES}
							{...(errors[getErrorKey("companyAddressTh")] && {
								onChange: handleInputChange("companyAddressTh"),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter company address in Thai
						</Field.Error>
						<ErrorMessageForm error={errors[getErrorKey("companyAddressTh")]} />
					</Field.Root>

					<Field.Root name="step1LabTestInformation.companyAddressEn">
						<Field.Label className="text-sm font-medium text-gray-900">
							Company Address (English) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter company address in English"
							className={INPUT_STYLES}
							{...(errors[getErrorKey("companyAddressEn")] && {
								onChange: handleInputChange("companyAddressEn"),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter company address in English
						</Field.Error>
						<ErrorMessageForm error={errors[getErrorKey("companyAddressEn")]} />
					</Field.Root>
				</FormGrid>
			</CollapsibleSection>

			{/* Tax Invoice Information */}
			<CollapsibleSection title="For Tax Invoice" defaultOpen>
				<FormGrid columns={2}>
					<Field.Root name="step1LabTestInformation.taxCompanyName">
						<Field.Label className="text-sm font-medium text-gray-900">
							Company Name <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter company name for tax invoice"
							className={INPUT_STYLES}
							{...(errors[getErrorKey("taxCompanyName")] && {
								onChange: handleInputChange("taxCompanyName"),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter company name
						</Field.Error>
						<ErrorMessageForm error={errors[getErrorKey("taxCompanyName")]} />
					</Field.Root>

					<Field.Root name="step1LabTestInformation.taxCompanyAddress">
						<Field.Label className="text-sm font-medium text-gray-900">
							Company Address <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter company address for tax invoice"
							className={INPUT_STYLES}
							{...(errors[getErrorKey("taxCompanyAddress")] && {
								onChange: handleInputChange("taxCompanyAddress"),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter company address
						</Field.Error>
						<ErrorMessageForm
							error={errors[getErrorKey("taxCompanyAddress")]}
						/>
					</Field.Root>

					<Field.Root name="step1LabTestInformation.taxIdentificationNumber">
						<Field.Label className="text-sm font-medium text-gray-900">
							Taxpayer Identification Number{" "}
							<span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter 13-digit tax ID"
							className={INPUT_STYLES}
							maxLength={13}
							{...(errors[getErrorKey("taxIdentificationNumber")] && {
								onChange: handleInputChange("taxIdentificationNumber"),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter taxpayer identification number
						</Field.Error>
						<ErrorMessageForm
							error={errors[getErrorKey("taxIdentificationNumber")]}
						/>
					</Field.Root>

					<Field.Root name="step1LabTestInformation.branchName">
						<Field.Label className="text-sm font-medium text-gray-900">
							Branch <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter branch name"
							className={INPUT_STYLES}
							{...(errors[getErrorKey("branchName")] && {
								onChange: handleInputChange("branchName"),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter branch name
						</Field.Error>
						<ErrorMessageForm error={errors[getErrorKey("branchName")]} />
					</Field.Root>
				</FormGrid>
			</CollapsibleSection>

			{/* Test Report Delivery */}
			<CollapsibleSection title="Test Report" defaultOpen>
				<div className="space-y-4">
					<FormGrid columns={2}>
						<Field.Root name="step1LabTestInformation.requiredReportIn">
							<Field.Label className="text-sm font-medium text-gray-900">
								Required Report In <span className="text-red-500">*</span>
							</Field.Label>
							<CheckboxGroup className="sm:flex-row sm:gap-4">
								<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
									<Checkbox.Root
										name="step1LabTestInformation.requiredReportIn"
										value="th"
										onCheckedChange={handleRequiredReportInChange("th")}
									>
										<Checkbox.Indicator>✓</Checkbox.Indicator>
									</Checkbox.Root>
									Thai
								</Field.Label>
								<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
									<Checkbox.Root
										name="step1LabTestInformation.requiredReportIn"
										value="en"
										onCheckedChange={handleRequiredReportInChange("en")}
									>
										<Checkbox.Indicator>✓</Checkbox.Indicator>
									</Checkbox.Root>
									English
								</Field.Label>
							</CheckboxGroup>
							<ErrorMessageForm
								error={errors[getErrorKey("requiredReportIn")]}
							/>
						</Field.Root>

						<Field.Root name="step1LabTestInformation.trInform">
							<Field.Label className="text-sm font-medium text-gray-900">
								Test Report Inform via <span className="text-red-500">*</span>
							</Field.Label>
							<RadioGroup
								name="step1LabTestInformation.trInform"
								required
								className="sm:flex-row sm:gap-4"
								onValueChange={(value: unknown) => {
									setTrInform(value as string);
									handleRadioChange("trInform")(value);
								}}
							>
								<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
									<Radio.Root value="email">
										<Radio.Indicator />
									</Radio.Root>
									Email
								</Field.Label>
								<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
									<Radio.Root value="fax">
										<Radio.Indicator />
									</Radio.Root>
									Fax
								</Field.Label>
								<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
									<Radio.Root value="line">
										<Radio.Indicator />
									</Radio.Root>
									LINE
								</Field.Label>
							</RadioGroup>
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please select how to receive test report
							</Field.Error>
							<ErrorMessageForm error={errors[getErrorKey("trInform")]} />
						</Field.Root>
					</FormGrid>

					<FormGrid columns={2}>
						<Field.Root name="step1LabTestInformation.originalTRTransfer">
							<Field.Label className="text-sm font-medium text-gray-900">
								Original TR Transfer <span className="text-red-500">*</span>
							</Field.Label>
							<RadioGroup
								name="step1LabTestInformation.originalTRTransfer"
								required
								onValueChange={handleRadioChange("originalTRTransfer")}
							>
								<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
									<Radio.Root value="true">
										<Radio.Indicator />
									</Radio.Root>
									By Hand
								</Field.Label>
							</RadioGroup>
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please select transfer method
							</Field.Error>
							<ErrorMessageForm
								error={errors[getErrorKey("originalTRTransfer")]}
							/>
						</Field.Root>

						<Field.Root name="step1LabTestInformation.byPost">
							<Field.Label className="text-sm font-medium text-gray-900">
								By Post <span className="text-red-500">*</span>
							</Field.Label>
							<RadioGroup
								name="step1LabTestInformation.byPost"
								required
								onValueChange={(value: unknown) => {
									setByPost(value as string);
									handleRadioChange("byPost")(value);
								}}
							>
								<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
									<Radio.Root value="report-address">
										<Radio.Indicator />
									</Radio.Root>
									Use Report Address
								</Field.Label>
								<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
									<Radio.Root value="invoice-address">
										<Radio.Indicator />
									</Radio.Root>
									Use Invoice Address
								</Field.Label>
								<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
									<Radio.Root value="other">
										<Radio.Indicator />
									</Radio.Root>
									Other Address
								</Field.Label>
							</RadioGroup>
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please select postal option
							</Field.Error>
							<ErrorMessageForm error={errors[getErrorKey("byPost")]} />
						</Field.Root>
					</FormGrid>

					{byPost === "other" && (
						<Field.Root name="step1LabTestInformation.byPostAddress">
							<Field.Label className="text-sm font-medium text-gray-900">
								Other Address <span className="text-red-500">*</span>
							</Field.Label>
							<Field.Control
								required
								placeholder="Enter other address"
								className={INPUT_STYLES}
								{...(errors[getErrorKey("byPostAddress")] && {
									onChange: handleInputChange("byPostAddress"),
								})}
							/>
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please enter other address
							</Field.Error>
							<ErrorMessageForm error={errors[getErrorKey("byPostAddress")]} />
						</Field.Root>
					)}
				</div>
			</CollapsibleSection>

			{/* Contact Person */}
			<CollapsibleSection title="Contact Person" defaultOpen>
				<FormGrid columns={2}>
					<Field.Root name="step1LabTestInformation.contactPersonName">
						<Field.Label className="text-sm font-medium text-gray-900">
							Name <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter contact person name"
							className={INPUT_STYLES}
							{...(errors[getErrorKey("contactPersonName")] && {
								onChange: handleInputChange("contactPersonName"),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter contact person name
						</Field.Error>
						<ErrorMessageForm
							error={errors[getErrorKey("contactPersonName")]}
						/>
					</Field.Root>

					<Field.Root name="step1LabTestInformation.contactPersonPotision">
						<Field.Label className="text-sm font-medium text-gray-900">
							Position
						</Field.Label>
						<Field.Control
							placeholder="Enter position (optional)"
							className={INPUT_STYLES}
						/>
					</Field.Root>

					<Field.Root name="step1LabTestInformation.contactPersonTel">
						<Field.Label className="text-sm font-medium text-gray-900">
							Tel <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							required
							placeholder="Enter phone number"
							className={INPUT_STYLES}
							{...(errors[getErrorKey("contactPersonTel")] && {
								onChange: handleInputChange("contactPersonTel"),
							})}
						/>
						<Field.Error className="text-sm text-red-500" match="valueMissing">
							Please enter phone number
						</Field.Error>
						<ErrorMessageForm error={errors[getErrorKey("contactPersonTel")]} />
					</Field.Root>

					<Field.Root name="step1LabTestInformation.contactPersonFax">
						<Field.Label className="text-sm font-medium text-gray-900">
							Fax{" "}
							{trInform === "fax" && <span className="text-red-500">*</span>}
						</Field.Label>
						<Field.Control
							placeholder="Enter fax number"
							className={INPUT_STYLES}
							required={trInform === "fax"}
							{...(errors[getErrorKey("contactPersonFax")] && {
								onChange: handleInputChange("contactPersonFax"),
							})}
						/>
						{trInform === "fax" && (
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please enter fax number (required when inform via Fax)
							</Field.Error>
						)}
						<ErrorMessageForm error={errors[getErrorKey("contactPersonFax")]} />
					</Field.Root>

					<Field.Root name="step1LabTestInformation.contactPersonMobile">
						<Field.Label className="text-sm font-medium text-gray-900">
							Mobile
						</Field.Label>
						<Field.Control
							placeholder="Enter mobile number (optional)"
							className={INPUT_STYLES}
							{...(errors[getErrorKey("contactPersonMobile")] && {
								onChange: handleInputChange("contactPersonMobile"),
							})}
						/>
						<ErrorMessageForm
							error={errors[getErrorKey("contactPersonMobile")]}
						/>
					</Field.Root>

					<Field.Root name="step1LabTestInformation.contactPersonLineId">
						<Field.Label className="text-sm font-medium text-gray-900">
							LINE ID{" "}
							{trInform === "line" && <span className="text-red-500">*</span>}
						</Field.Label>
						<Field.Control
							placeholder="Enter LINE ID"
							className={INPUT_STYLES}
							required={trInform === "line"}
							{...(errors[getErrorKey("contactPersonLineId")] && {
								onChange: handleInputChange("contactPersonLineId"),
							})}
						/>
						{trInform === "line" && (
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please enter LINE ID (required when inform via LINE)
							</Field.Error>
						)}
						<ErrorMessageForm
							error={errors[getErrorKey("contactPersonLineId")]}
						/>
					</Field.Root>

					<Field.Root name="step1LabTestInformation.contactPersonEmail">
						<Field.Label className="text-sm font-medium text-gray-900">
							E-mail{" "}
							{trInform === "email" && <span className="text-red-500">*</span>}
						</Field.Label>
						<Field.Control
							type="email"
							placeholder="Enter email address"
							className={INPUT_STYLES}
							required={trInform === "email"}
							{...(errors[getErrorKey("contactPersonEmail")] && {
								onChange: handleInputChange("contactPersonEmail"),
							})}
						/>
						{trInform === "email" && (
							<Field.Error
								className="text-sm text-red-500"
								match="valueMissing"
							>
								Please enter email (required when inform via Email)
							</Field.Error>
						)}
						<Field.Error className="text-sm text-red-500" match="typeMismatch">
							Please enter a valid email address
						</Field.Error>
						<ErrorMessageForm
							error={errors[getErrorKey("contactPersonEmail")]}
						/>
					</Field.Root>
				</FormGrid>
			</CollapsibleSection>
		</StepContainer>
	);
};
