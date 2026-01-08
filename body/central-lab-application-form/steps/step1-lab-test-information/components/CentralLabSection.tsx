import { useFormContext } from "react-hook-form";
import { centralLabBranchOptions } from "@/body/central-lab-application-form/form-options";
import type { CentralLabApplicationData } from "@/body/central-lab-application-form/schema";
import { CollapsibleSection } from "@/components/base-ui-form/collapsible-section";
import { RadioGroupController } from "@/components/form-controllers";
import { FieldLabel } from "@/components/ui/field";
import { RadioGroupItem } from "@/components/ui/radio-group";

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
					<FieldLabel
						key={option.value}
						className="cla-field-value flex items-center gap-3 cursor-pointer font-normal"
					>
						<RadioGroupItem value={option.value} />
						{option.label}
					</FieldLabel>
				))}
			</RadioGroupController>
		</CollapsibleSection>
	);
};
