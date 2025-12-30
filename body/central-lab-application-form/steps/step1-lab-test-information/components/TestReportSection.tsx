import { useFormContext } from "react-hook-form";
import type { CentralLabApplicationData } from "@/body/central-lab-application-form/schema";
import * as Checkbox from "@/components/base-ui-form/checkbox";
import { CollapsibleSection } from "@/components/base-ui-form/collapsible-section";
import * as Field from "@/components/base-ui-form/field";
import { InputController } from "@/components/form-controllers";
import { FormGrid } from "@/components/form-grid";

interface TestReportSectionProps {
	sameCompanyForTaxReport: boolean;
	setSameCompanyForTaxReport: (value: boolean) => void;
}

export const TestReportSection = ({
	sameCompanyForTaxReport,
	setSameCompanyForTaxReport,
}: TestReportSectionProps) => {
	const { control } = useFormContext<CentralLabApplicationData>();

	return (
		<CollapsibleSection title="For Test Report" defaultOpen>
			<div className="space-y-4">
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
						placeholder="Enter company address in English"
					/>
				</FormGrid>

				<Field.Root>
					<Field.Label className="cla-field-value flex items-center gap-2 cursor-pointer w-fit">
						<Checkbox.Root
							checked={sameCompanyForTaxReport}
							onCheckedChange={(checked) =>
								setSameCompanyForTaxReport(checked as boolean)
							}
						>
							<Checkbox.Indicator>✓</Checkbox.Indicator>
						</Checkbox.Root>
						Same company for tax report
					</Field.Label>
				</Field.Root>
			</div>
		</CollapsibleSection>
	);
};
