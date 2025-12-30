import { useFormContext } from "react-hook-form";
import type { CentralLabApplicationData } from "@/body/central-lab-application-form/schema";
import { CollapsibleSection } from "@/components/base-ui-form/collapsible-section";
import { InputController } from "@/components/form-controllers";
import { FormGrid } from "@/components/form-grid";

export const ContactPersonSection = () => {
	const { control, watch } = useFormContext<CentralLabApplicationData>();
	const trInform = watch("step1LabTestInformation.trInform");

	return (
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
	);
};
