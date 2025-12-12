"use client";

import { useState } from "react";
import * as Checkbox from "@/components/base-ui-form/checkbox";
import { CheckboxGroup } from "@/components/base-ui-form/checkbox-group";
import { CollapsibleSection } from "@/components/base-ui-form/collapsible-section";
import * as Field from "@/components/base-ui-form/field";
import { FieldError } from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { RadioGroup } from "@/components/base-ui-form/radio-group";
import { FormGrid } from "@/components/form-grid";
import { StepContainer } from "../../../../components/central-lab-application-form/step-container";

const INPUT_STYLES =
	"h-10 w-full rounded-md border border-gray-200 pl-3.5 text-base text-gray-900 focus:outline focus:outline-2 focus:-outline-offset-1 focus:outline-blue-800";

interface Step1Props {
	errors?: Record<string, string>;
}

const centralLabBranchOptions = [
	{
		value: "bangkok",
		label: "Bangkok Branch",
	},
	{
		value: "chiang-mai",
		label: "Chiang Mai Branch",
	},
	{
		value: "khon-kaen",
		label: "Khon Kaen Branch",
	},
	{
		value: "songkhla",
		label: "Songkhla Branch",
	},
	{
		value: "chachoengsao",
		label: "Chachoengsao Branch",
	},
	{
		value: "samut-sakhon",
		label: "Samut Sakhon Branch",
	},
];

export const Step1LabTestInformation = ({ errors }: Step1Props) => {
	const [byPost, setByPost] = useState<string>("");

	return (
		<StepContainer
			title="Lab Test Information"
			description="Please provide your laboratory test information"
		>
			{/* Central Lab Selection */}
			<CollapsibleSection title="Central Lab" defaultOpen>
				<Field.Root
					name="step1LabTestInformation.centralLabBranch"
					invalid={!!errors?.["step1LabTestInformation.centralLabBranch"]}
				>
					<Field.Label>
						Select Central Lab <span className="text-red-500">*</span>
					</Field.Label>
					<RadioGroup
						name="step1LabTestInformation.centralLabBranch"
						required
						className="md:grid md:grid-cols-2 md:gap-x-4"
						value={centralLabBranchOptions[0].value}
					>
						{centralLabBranchOptions.map((option) => (
							<Field.Label key={option.value}>
								<Radio.Root value={option.value}>
									<Radio.Indicator />
								</Radio.Root>
								{option.label}
							</Field.Label>
						))}
					</RadioGroup>
					<FieldError>
						{errors?.["step1LabTestInformation.centralLabBranch"]}
					</FieldError>
				</Field.Root>
			</CollapsibleSection>

			{/* Company Information for Test Report */}
			<CollapsibleSection title="For Test Report" defaultOpen>
				<FormGrid columns={2}>
					<Field.Root
						name="step1LabTestInformation.companyNameTh"
						invalid={!!errors?.["step1LabTestInformation.companyNameTh"]}
					>
						<Field.Label>
							Company Name (Thai) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.companyNameTh"
							placeholder="Enter company name in Thai"
							className={INPUT_STYLES}
							required
						/>
						<FieldError match="valueMissing">
							err
							{errors?.["step1LabTestInformation.companyNameTh"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.companyNameEn"
						invalid={!!errors?.["step1LabTestInformation.companyNameEn"]}
					>
						<Field.Label>
							Company Name (English) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.companyNameEn"
							placeholder="Enter company name in English"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.companyNameEn"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.companyAddressTh"
						invalid={!!errors?.["step1LabTestInformation.companyAddressTh"]}
					>
						<Field.Label>
							Company Address (Thai) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.companyAddressTh"
							placeholder="Enter company address in Thai"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.companyAddressTh"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.companyAddressEn"
						invalid={!!errors?.["step1LabTestInformation.companyAddressEn"]}
					>
						<Field.Label>
							Company Address (English) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.companyAddressEn"
							placeholder="Enter company address in English"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.companyAddressEn"]}
						</FieldError>
					</Field.Root>
				</FormGrid>
			</CollapsibleSection>

			{/* Tax Invoice Information */}
			<CollapsibleSection title="For Tax Invoice" defaultOpen>
				<FormGrid columns={2}>
					<Field.Root
						name="step1LabTestInformation.taxCompanyName"
						invalid={!!errors?.["step1LabTestInformation.taxCompanyName"]}
					>
						<Field.Label>
							Company Name <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.taxCompanyName"
							placeholder="Enter company name for tax invoice"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.taxCompanyName"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.taxCompanyAddress"
						invalid={!!errors?.["step1LabTestInformation.taxCompanyAddress"]}
					>
						<Field.Label>
							Company Address <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.taxCompanyAddress"
							placeholder="Enter company address for tax invoice"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.taxCompanyAddress"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.taxIdentificationNumber"
						invalid={
							!!errors?.["step1LabTestInformation.taxIdentificationNumber"]
						}
					>
						<Field.Label>
							Taxpayer Identification Number{" "}
							<span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.taxIdentificationNumber"
							placeholder="Enter 13-digit tax ID"
							className={INPUT_STYLES}
							maxLength={13}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.taxIdentificationNumber"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.branchName"
						invalid={!!errors?.["step1LabTestInformation.branchName"]}
					>
						<Field.Label>
							Branch <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.branchName"
							placeholder="Enter branch name"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.branchName"]}
						</FieldError>
					</Field.Root>
				</FormGrid>
			</CollapsibleSection>

			{/* Test Report Delivery */}
			<CollapsibleSection title="Test Report" defaultOpen>
				<div className="space-y-4">
					<FormGrid columns={2}>
						<Field.Root
							name="step1LabTestInformation.requiredReportIn"
							invalid={!!errors?.["step1LabTestInformation.requiredReportIn"]}
						>
							<Field.Label>
								Required Report In <span className="text-red-500">*</span>
							</Field.Label>
							<CheckboxGroup className="sm:flex-row sm:gap-4">
								<Field.Label>
									<Checkbox.Root
										name="step1LabTestInformation.requiredReportIn"
										value="th"
									>
										<Checkbox.Indicator>✓</Checkbox.Indicator>
									</Checkbox.Root>
									Thai
								</Field.Label>
								<Field.Label>
									<Checkbox.Root
										name="step1LabTestInformation.requiredReportIn"
										value="en"
									>
										<Checkbox.Indicator>✓</Checkbox.Indicator>
									</Checkbox.Root>
									English
								</Field.Label>
							</CheckboxGroup>
							<FieldError>
								{errors?.["step1LabTestInformation.requiredReportIn"]}
							</FieldError>
						</Field.Root>

						<Field.Root
							name="step1LabTestInformation.trInform"
							invalid={!!errors?.["step1LabTestInformation.trInform"]}
						>
							<Field.Label>
								Test Report Inform via <span className="text-red-500">*</span>
							</Field.Label>
							<RadioGroup
								name="step1LabTestInformation.trInform"
								required
								className="sm:flex-row sm:gap-4"
							>
								<Field.Label>
									<Radio.Root value="email">
										<Radio.Indicator />
									</Radio.Root>
									Email
								</Field.Label>
								<Field.Label>
									<Radio.Root value="fax">
										<Radio.Indicator />
									</Radio.Root>
									Fax
								</Field.Label>
								<Field.Label>
									<Radio.Root value="line">
										<Radio.Indicator />
									</Radio.Root>
									LINE
								</Field.Label>
							</RadioGroup>
							<FieldError>
								{errors?.["step1LabTestInformation.trInform"]}
							</FieldError>
						</Field.Root>
					</FormGrid>

					<FormGrid columns={2}>
						<Field.Root
							name="step1LabTestInformation.originalTRTransfer"
							invalid={!!errors?.["step1LabTestInformation.originalTRTransfer"]}
						>
							<Field.Label>
								Original TR Transfer <span className="text-red-500">*</span>
							</Field.Label>
							<RadioGroup
								name="step1LabTestInformation.originalTRTransfer"
								required
							>
								<Field.Label>
									<Radio.Root value="true">
										<Radio.Indicator />
									</Radio.Root>
									By Hand
								</Field.Label>
							</RadioGroup>
							<FieldError>
								{errors?.["step1LabTestInformation.originalTRTransfer"]}
							</FieldError>
						</Field.Root>

						<Field.Root
							name="step1LabTestInformation.byPost"
							invalid={!!errors?.["step1LabTestInformation.byPost"]}
						>
							<Field.Label>
								By Post <span className="text-red-500">*</span>
							</Field.Label>
							<RadioGroup
								name="step1LabTestInformation.byPost"
								required
								onValueChange={(value: unknown) => setByPost(value as string)}
							>
								<Field.Label>
									<Radio.Root value="report-address">
										<Radio.Indicator />
									</Radio.Root>
									Use Report Address
								</Field.Label>
								<Field.Label>
									<Radio.Root value="invoice-address">
										<Radio.Indicator />
									</Radio.Root>
									Use Invoice Address
								</Field.Label>
								<Field.Label>
									<Radio.Root value="other">
										<Radio.Indicator />
									</Radio.Root>
									Other Address
								</Field.Label>
							</RadioGroup>
							<FieldError>
								{errors?.["step1LabTestInformation.byPost"]}
							</FieldError>
						</Field.Root>
					</FormGrid>

					{byPost === "other" && (
						<Field.Root
							name="step1LabTestInformation.byPostAddress"
							invalid={!!errors?.["step1LabTestInformation.byPostAddress"]}
						>
							<Field.Label>
								Other Address <span className="text-red-500">*</span>
							</Field.Label>
							<Field.Control
								name="step1LabTestInformation.byPostAddress"
								placeholder="Enter other address"
								className={INPUT_STYLES}
								required
							/>
							<FieldError>
								{errors?.["step1LabTestInformation.byPostAddress"]}
							</FieldError>
						</Field.Root>
					)}
				</div>
			</CollapsibleSection>

			{/* Contact Person */}
			<CollapsibleSection title="Contact Person" defaultOpen>
				<FormGrid columns={2}>
					<Field.Root
						name="step1LabTestInformation.contactPersonName"
						invalid={!!errors?.["step1LabTestInformation.contactPersonName"]}
					>
						<Field.Label>
							Name <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonName"
							placeholder="Enter contact person name"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.contactPersonName"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.contactPersonPotision"
						invalid={
							!!errors?.["step1LabTestInformation.contactPersonPotision"]
						}
					>
						<Field.Label>Position</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonPotision"
							placeholder="Enter position (optional)"
							className={INPUT_STYLES}
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.contactPersonPotision"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.contactPersonTel"
						invalid={!!errors?.["step1LabTestInformation.contactPersonTel"]}
					>
						<Field.Label>
							Tel <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonTel"
							placeholder="Enter phone number"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.contactPersonTel"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.contactPersonFax"
						invalid={!!errors?.["step1LabTestInformation.contactPersonFax"]}
					>
						<Field.Label>
							Fax <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonFax"
							placeholder="Enter fax number"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.contactPersonFax"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.contactPersonMobile"
						invalid={!!errors?.["step1LabTestInformation.contactPersonMobile"]}
					>
						<Field.Label>Mobile</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonMobile"
							placeholder="Enter mobile number (optional)"
							className={INPUT_STYLES}
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.contactPersonMobile"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.contactPersonLineId"
						invalid={!!errors?.["step1LabTestInformation.contactPersonLineId"]}
					>
						<Field.Label>
							LINE ID <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonLineId"
							placeholder="Enter LINE ID"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.contactPersonLineId"]}
						</FieldError>
					</Field.Root>

					<Field.Root
						name="step1LabTestInformation.contactPersonEmail"
						invalid={!!errors?.["step1LabTestInformation.contactPersonEmail"]}
					>
						<Field.Label>
							E-mail <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonEmail"
							placeholder="Enter email address"
							className={INPUT_STYLES}
							required
						/>
						<FieldError>
							{errors?.["step1LabTestInformation.contactPersonEmail"]}
						</FieldError>
					</Field.Root>
				</FormGrid>
			</CollapsibleSection>
		</StepContainer>
	);
};
