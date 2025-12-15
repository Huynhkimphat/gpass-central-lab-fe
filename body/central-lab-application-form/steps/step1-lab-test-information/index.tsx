"use client";

import { useFormContext } from "react-hook-form";
import type { CentralLabApplicationData } from "@/body/central-lab-application-form/schema";
import * as Checkbox from "@/components/base-ui-form/checkbox";
import { CollapsibleSection } from "@/components/base-ui-form/collapsible-section";
import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { StepContainer } from "@/components/central-lab-application-form/step-container";
import {
	CheckboxGroupController,
	InputController,
	RadioGroupController,
} from "@/components/form-controllers";
import { FormGrid } from "@/components/form-grid";

const centralLabBranchOptions = [
	{ value: "bangkok", label: "Bangkok Branch" },
	{ value: "chiang-mai", label: "Chiang Mai Branch" },
	{ value: "khon-kaen", label: "Khon Kaen Branch" },
	{ value: "songkhla", label: "Songkhla Branch" },
	{ value: "chachoengsao", label: "Chachoengsao Branch" },
	{ value: "samut-sakhon", label: "Samut Sakhon Branch" },
];

const requiredReportInOptions = [
	{ value: "th", label: "Thai" },
	{ value: "en", label: "English" },
];

const trInformOptions = [
	{ value: "email", label: "Email" },
	{ value: "fax", label: "Fax" },
	{ value: "line", label: "LINE" },
];

const byPostOptions = [
	{ value: "report-address", label: "Use Report Address" },
	{ value: "invoice-address", label: "Use Invoice Address" },
	{ value: "other", label: "Other Address" },
];

export const Step1LabTestInformation = () => {
	const { control, watch } = useFormContext<CentralLabApplicationData>();

	// Watch conditional fields
	const byPost = watch("step1LabTestInformation.byPost");
	const trInform = watch("step1LabTestInformation.trInform");

	return (
		<StepContainer
			title="Lab Test Information"
			description="Please provide your laboratory test information"
		>
			{/* Central Lab Selection */}
			<CollapsibleSection title="Central Lab" defaultOpen>
				<RadioGroupController
					name="step1LabTestInformation.centralLabBranch"
					control={control}
					label="Select Central Lab"
					required
					className="md:grid md:grid-cols-2 md:gap-x-4"
				>
					{centralLabBranchOptions.map((option) => (
						<Field.Item key={option.value}>
							<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
								<Radio.Root value={option.value}>
									<Radio.Indicator />
								</Radio.Root>
								{option.label}
							</Field.Label>
						</Field.Item>
					))}
				</RadioGroupController>
			</CollapsibleSection>

			{/* Company Information for Test Report */}
			<CollapsibleSection title="For Test Report" defaultOpen>
				<FormGrid columns={2}>
					<InputController
						name="step1LabTestInformation.companyNameTh"
						control={control}
						label="Company Name (Thai)"
						required
						placeholder="Enter company name in Thai"
					/>

					<InputController
						name="step1LabTestInformation.companyNameEn"
						control={control}
						label="Company Name (English)"
						// required
						placeholder="Enter company name in English"
					/>

					<InputController
						name="step1LabTestInformation.companyAddressTh"
						control={control}
						label="Company Address (Thai)"
						required
						placeholder="Enter company address in Thai"
					/>

					<InputController
						name="step1LabTestInformation.companyAddressEn"
						control={control}
						label="Company Address (English)"
						required
						placeholder="Enter company address in English"
					/>
				</FormGrid>
			</CollapsibleSection>

			{/* Tax Invoice Information */}
			<CollapsibleSection title="For Tax Invoice" defaultOpen>
				<FormGrid columns={2}>
					<InputController
						name="step1LabTestInformation.taxCompanyName"
						control={control}
						label="Company Name"
						required
						placeholder="Enter company name for tax invoice"
					/>

					<InputController
						name="step1LabTestInformation.taxCompanyAddress"
						control={control}
						label="Company Address"
						required
						placeholder="Enter company address for tax invoice"
					/>

					<InputController
						name="step1LabTestInformation.taxIdentificationNumber"
						control={control}
						label="Taxpayer Identification Number"
						required
						placeholder="Enter 13-digit tax ID"
						maxLength={13}
					/>

					<InputController
						name="step1LabTestInformation.branchName"
						control={control}
						label="Branch"
						required
						placeholder="Enter branch name"
					/>
				</FormGrid>
			</CollapsibleSection>

			{/* Test Report Delivery */}
			<CollapsibleSection title="Test Report" defaultOpen>
				<div className="space-y-4">
					<FormGrid columns={2}>
						<CheckboxGroupController
							name="step1LabTestInformation.requiredReportIn"
							control={control}
							label="Required Report In"
							required
							className="sm:flex-row sm:gap-4"
						>
							{({ value, onChange }) => (
								<>
									{requiredReportInOptions.map((option) => (
										<Field.Item key={option.value}>
											<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
												<Checkbox.Root
													value={option.value}
													checked={value?.includes(option.value)}
													onCheckedChange={(checked) =>
														onChange(option.value, checked as boolean)
													}
												>
													<Checkbox.Indicator>✓</Checkbox.Indicator>
												</Checkbox.Root>
												{option.label}
											</Field.Label>
										</Field.Item>
									))}
								</>
							)}
						</CheckboxGroupController>

						<RadioGroupController
							name="step1LabTestInformation.trInform"
							control={control}
							label="Test Report Inform via"
							required
							className="sm:flex-row sm:gap-4"
						>
							{trInformOptions.map((option) => (
								<Field.Item key={option.value}>
									<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
										<Radio.Root value={option.value}>
											<Radio.Indicator />
										</Radio.Root>
										{option.label}
									</Field.Label>
								</Field.Item>
							))}
						</RadioGroupController>
					</FormGrid>
					<FormGrid columns={2}>
						<RadioGroupController
							name="step1LabTestInformation.originalTRTransfer"
							control={control}
							label="Original TR Transfer"
							required
						>
							<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
								<Radio.Root value={true}>
									<Radio.Indicator />
								</Radio.Root>
								By Hand
							</Field.Label>
						</RadioGroupController>

						<RadioGroupController
							name="step1LabTestInformation.byPost"
							control={control}
							label="By Post"
							required
						>
							{byPostOptions.map((option) => (
								<Field.Item key={option.value}>
									<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
										<Radio.Root value={option.value}>
											<Radio.Indicator />
										</Radio.Root>
										{option.label}
									</Field.Label>
								</Field.Item>
							))}
						</RadioGroupController>
					</FormGrid>

					{byPost === "other" && (
						<InputController
							name="step1LabTestInformation.byPostAddress"
							control={control}
							label="Other Address"
							required
							placeholder="Enter other address"
						/>
					)}
				</div>
			</CollapsibleSection>

			{/* Contact Person */}
			<CollapsibleSection title="Contact Person" defaultOpen>
				<FormGrid columns={2}>
					<InputController
						name="step1LabTestInformation.contactPersonName"
						control={control}
						label="Name"
						required
						placeholder="Enter contact person name"
					/>

					<InputController
						name="step1LabTestInformation.contactPersonPotision"
						control={control}
						label="Position"
						placeholder="Enter position (optional)"
					/>

					<InputController
						name="step1LabTestInformation.contactPersonTel"
						control={control}
						label="Tel"
						required
						placeholder="Enter phone number"
					/>

					<InputController
						name="step1LabTestInformation.contactPersonFax"
						control={control}
						label="Fax"
						required={trInform === "fax"}
						placeholder="Enter fax number"
					/>

					<InputController
						name="step1LabTestInformation.contactPersonMobile"
						control={control}
						label="Mobile"
						placeholder="Enter mobile number (optional)"
					/>

					<InputController
						name="step1LabTestInformation.contactPersonLineId"
						control={control}
						label="LINE ID"
						required={trInform === "line"}
						placeholder="Enter LINE ID"
					/>

					<InputController
						name="step1LabTestInformation.contactPersonEmail"
						control={control}
						label="E-mail"
						required={trInform === "email"}
						type="email"
						placeholder="Enter email address"
					/>
				</FormGrid>
			</CollapsibleSection>
		</StepContainer>
	);
};
