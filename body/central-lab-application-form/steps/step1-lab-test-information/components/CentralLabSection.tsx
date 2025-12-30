import { useFormContext } from "react-hook-form";
import { centralLabBranchOptions } from "@/body/central-lab-application-form/form-options";
import type { CentralLabApplicationData } from "@/body/central-lab-application-form/schema";
import { CollapsibleSection } from "@/components/base-ui-form/collapsible-section";
import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { RadioGroupController } from "@/components/form-controllers";

export const CentralLabSection = () => {
	const { control } = useFormContext<CentralLabApplicationData>();

	return (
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
						<Field.Label className="cla-field-value flex items-center gap-3 cursor-pointer">
							<Radio.Root value={option.value}>
								<Radio.Indicator />
							</Radio.Root>
							{option.label}
						</Field.Label>
					</Field.Item>
				))}
			</RadioGroupController>
		</CollapsibleSection>
	);
};
