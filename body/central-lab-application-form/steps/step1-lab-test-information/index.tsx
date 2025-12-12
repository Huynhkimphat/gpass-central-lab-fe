"use client";

import { useFormContext } from "react-hook-form";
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
import type { CentralLabApplicationData } from "../../schema";

const centralLabBranchOptions = [
	{ value: "bangkok", label: "Bangkok Branch" },
	{ value: "chiang-mai", label: "Chiang Mai Branch" },
	{ value: "khon-kaen", label: "Khon Kaen Branch" },
	{ value: "songkhla", label: "Songkhla Branch" },
	{ value: "chachoengsao", label: "Chachoengsao Branch" },
	{ value: "samut-sakhon", label: "Samut Sakhon Branch" },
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
									<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
										<Checkbox.Root
											value="th"
											checked={value?.includes("th")}
											onCheckedChange={(checked) =>
												onChange("th", checked as boolean)
											}
										>
											<Checkbox.Indicator>✓</Checkbox.Indicator>
										</Checkbox.Root>
										Thai
									</Field.Label>
									<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
										<Checkbox.Root
											value="en"
											checked={value?.includes("en")}
											onCheckedChange={(checked) =>
												onChange("en", checked as boolean)
											}
										>
											<Checkbox.Indicator>✓</Checkbox.Indicator>
										</Checkbox.Root>
										English
									</Field.Label>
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
