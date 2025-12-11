"use client";

import { useState } from "react";
import * as Checkbox from "@/components/base-ui-form/checkbox";
import { CheckboxGroup } from "@/components/base-ui-form/checkbox-group";
import { CollapsibleSection } from "@/components/base-ui-form/collapsible-section";
import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { RadioGroup } from "@/components/base-ui-form/radio-group";
import { FormGrid } from "@/components/form-grid";
import { StepContainer } from "../../../../components/central-lab-application-form/step-container";

const INPUT_STYLES =
	"h-10 w-full rounded-md border border-gray-200 pl-3.5 text-base text-gray-900 focus:outline focus:outline-2 focus:-outline-offset-1 focus:outline-blue-800";

interface Step1Props {
	errors?: Record<string, string>;
}

export const Step1LabTestInformation = ({ errors }: Step1Props) => {
	const [trInform, setTrInform] = useState<string>("");
	const [byPost, setByPost] = useState<string>("");

	return (
		<StepContainer
			title="Lab Test Information"
			description="Please provide your laboratory test information"
		>
			{/* Central Lab Selection */}
			<CollapsibleSection title="Central Lab" defaultOpen>
				<Field.Root>
					<Field.Label>
						Select Central Lab <span className="text-red-500">*</span>
					</Field.Label>
					<RadioGroup
						name="step1LabTestInformation.centralLabBranch"
						required
						className="md:grid md:grid-cols-2 md:gap-x-4"
					>
						<Field.Label>
							<Radio.Root value="bangkok">
								<Radio.Indicator />
							</Radio.Root>
							Bangkok Branch
						</Field.Label>
						<Field.Label>
							<Radio.Root value="chiang-mai">
								<Radio.Indicator />
							</Radio.Root>
							Chiang Mai Branch
						</Field.Label>
						<Field.Label>
							<Radio.Root value="khon-kaen">
								<Radio.Indicator />
							</Radio.Root>
							Khon Kaen Branch
						</Field.Label>
						<Field.Label>
							<Radio.Root value="songkhla">
								<Radio.Indicator />
							</Radio.Root>
							Songkhla Branch
						</Field.Label>
						<Field.Label>
							<Radio.Root value="chachoengsao">
								<Radio.Indicator />
							</Radio.Root>
							Chachoengsao Branch
						</Field.Label>
						<Field.Label>
							<Radio.Root value="samut-sakhon">
								<Radio.Indicator />
							</Radio.Root>
							Samut Sakhon Branch
						</Field.Label>
					</RadioGroup>
					{errors?.["step1LabTestInformation.centralLabBranch"] && (
						<p className="text-sm text-red-600">
							{errors["step1LabTestInformation.centralLabBranch"]}
						</p>
					)}
				</Field.Root>
			</CollapsibleSection>

			{/* Company Information for Test Report */}
			<CollapsibleSection title="For Test Report" defaultOpen>
				<FormGrid columns={2}>
					<Field.Root>
						<Field.Label>
							Company Name (Thai) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.companyNameTh"
							placeholder="Enter company name in Thai"
							className={INPUT_STYLES}
							required
						/>
						{errors?.["step1LabTestInformation.companyNameTh"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.companyNameTh"]}
							</p>
						)}
					</Field.Root>

					<Field.Root>
						<Field.Label>
							Company Name (English) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.companyNameEn"
							placeholder="Enter company name in English"
							className={INPUT_STYLES}
							required
						/>
						{errors?.["step1LabTestInformation.companyNameEn"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.companyNameEn"]}
							</p>
						)}
					</Field.Root>

					<Field.Root>
						<Field.Label>
							Company Address (Thai) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.companyAddressTh"
							placeholder="Enter company address in Thai"
							className={INPUT_STYLES}
							required
						/>
						{errors?.["step1LabTestInformation.companyAddressTh"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.companyAddressTh"]}
							</p>
						)}
					</Field.Root>

					<Field.Root>
						<Field.Label>
							Company Address (English) <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.companyAddressEn"
							placeholder="Enter company address in English"
							className={INPUT_STYLES}
							required
						/>
						{errors?.["step1LabTestInformation.companyAddressEn"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.companyAddressEn"]}
							</p>
						)}
					</Field.Root>
				</FormGrid>
			</CollapsibleSection>

			{/* Tax Invoice Information */}
			<CollapsibleSection title="For Tax Invoice" defaultOpen>
				<FormGrid columns={2}>
					<Field.Root>
						<Field.Label>
							Company Name <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.taxCompanyName"
							placeholder="Enter company name for tax invoice"
							className={INPUT_STYLES}
							required
						/>
						{errors?.["step1LabTestInformation.taxCompanyName"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.taxCompanyName"]}
							</p>
						)}
					</Field.Root>

					<Field.Root>
						<Field.Label>
							Company Address <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.taxCompanyAddress"
							placeholder="Enter company address for tax invoice"
							className={INPUT_STYLES}
							required
						/>
						{errors?.["step1LabTestInformation.taxCompanyAddress"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.taxCompanyAddress"]}
							</p>
						)}
					</Field.Root>

					<Field.Root>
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
						{errors?.["step1LabTestInformation.taxIdentificationNumber"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.taxIdentificationNumber"]}
							</p>
						)}
					</Field.Root>

					<Field.Root>
						<Field.Label>
							Branch <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.branchName"
							placeholder="Enter branch name"
							className={INPUT_STYLES}
							required
						/>
						{errors?.["step1LabTestInformation.branchName"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.branchName"]}
							</p>
						)}
					</Field.Root>
				</FormGrid>
			</CollapsibleSection>

			{/* Test Report Delivery */}
			<CollapsibleSection title="Test Report" defaultOpen>
				<div className="space-y-4">
					<Field.Root>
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
						{errors?.["step1LabTestInformation.requiredReportIn"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.requiredReportIn"]}
							</p>
						)}
					</Field.Root>

					<Field.Root>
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
					</Field.Root>

					<Field.Root>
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
						{errors?.["step1LabTestInformation.byPost"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.byPost"]}
							</p>
						)}
					</Field.Root>

					{byPost === "other" && (
						<Field.Root>
							<Field.Label>
								Other Address <span className="text-red-500">*</span>
							</Field.Label>
							<Field.Control
								name="step1LabTestInformation.byPostAddress"
								placeholder="Enter other address"
								className={INPUT_STYLES}
								required
							/>
							{errors?.["step1LabTestInformation.byPostAddress"] && (
								<p className="text-sm text-red-600">
									{errors["step1LabTestInformation.byPostAddress"]}
								</p>
							)}
						</Field.Root>
					)}

					<Field.Root>
						<Field.Label>
							TR Inform <span className="text-red-500">*</span>
						</Field.Label>
						<RadioGroup
							name="step1LabTestInformation.trInform"
							required
							onValueChange={(value: unknown) => setTrInform(value as string)}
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
						{errors?.["step1LabTestInformation.trInform"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.trInform"]}
							</p>
						)}
					</Field.Root>
				</div>
			</CollapsibleSection>

			{/* Contact Person */}
			<CollapsibleSection title="Contact Person" defaultOpen>
				<FormGrid columns={2}>
					<Field.Root>
						<Field.Label>
							Name <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonName"
							placeholder="Enter contact person name"
							className={INPUT_STYLES}
							required
						/>
						{errors?.["step1LabTestInformation.contactPersonName"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.contactPersonName"]}
							</p>
						)}
					</Field.Root>

					<Field.Root>
						<Field.Label>Position</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonPotision"
							placeholder="Enter position (optional)"
							className={INPUT_STYLES}
						/>
					</Field.Root>

					<Field.Root>
						<Field.Label>
							Tel <span className="text-red-500">*</span>
						</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonTel"
							placeholder="Enter phone number"
							className={INPUT_STYLES}
							required
						/>
						{errors?.["step1LabTestInformation.contactPersonTel"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.contactPersonTel"]}
							</p>
						)}
					</Field.Root>

					{trInform === "fax" && (
						<Field.Root>
							<Field.Label>
								Fax <span className="text-red-500">*</span>
							</Field.Label>
							<Field.Control
								name="step1LabTestInformation.contactPersonFax"
								placeholder="Enter fax number"
								className={INPUT_STYLES}
								required
							/>
							{errors?.["step1LabTestInformation.contactPersonFax"] && (
								<p className="text-sm text-red-600">
									{errors["step1LabTestInformation.contactPersonFax"]}
								</p>
							)}
						</Field.Root>
					)}

					<Field.Root>
						<Field.Label>Mobile</Field.Label>
						<Field.Control
							name="step1LabTestInformation.contactPersonMobile"
							placeholder="Enter mobile number (optional)"
							className={INPUT_STYLES}
						/>
						{errors?.["step1LabTestInformation.contactPersonMobile"] && (
							<p className="text-sm text-red-600">
								{errors["step1LabTestInformation.contactPersonMobile"]}
							</p>
						)}
					</Field.Root>

					{trInform === "line" && (
						<Field.Root>
							<Field.Label>
								LINE ID <span className="text-red-500">*</span>
							</Field.Label>
							<Field.Control
								name="step1LabTestInformation.contactPersonLineId"
								placeholder="Enter LINE ID"
								className={INPUT_STYLES}
								required
							/>
							{errors?.["step1LabTestInformation.contactPersonLineId"] && (
								<p className="text-sm text-red-600">
									{errors["step1LabTestInformation.contactPersonLineId"]}
								</p>
							)}
						</Field.Root>
					)}

					{trInform === "email" && (
						<Field.Root>
							<Field.Label>
								E-mail <span className="text-red-500">*</span>
							</Field.Label>
							<Field.Control
								type="email"
								name="step1LabTestInformation.contactPersonEmail"
								placeholder="Enter email address"
								className={INPUT_STYLES}
								required
							/>
							{errors?.["step1LabTestInformation.contactPersonEmail"] && (
								<p className="text-sm text-red-600">
									{errors["step1LabTestInformation.contactPersonEmail"]}
								</p>
							)}
						</Field.Root>
					)}
				</FormGrid>
			</CollapsibleSection>
		</StepContainer>
	);
};
