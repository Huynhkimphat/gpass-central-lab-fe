import { CentralLabFormRoot } from "@/components/central-lab-application-form/form/CentralLabForm";
import { FormActions } from "@/components/central-lab-application-form/form/FormActions";
import { FormContent } from "@/components/central-lab-application-form/form/FormContent";

export { useCentralLabFormContext } from "@/components/central-lab-application-form/form/CentralLabForm";

/**
 * CentralLabForm - Compound component for the Central Lab Application form
 * Usage:
 * <CentralLabForm {...props}>
 *   <CentralLabForm.Content>...</CentralLabForm.Content>
 *   <CentralLabForm.Actions />
 * </CentralLabForm>
 */
export const CentralLabForm = Object.assign(CentralLabFormRoot, {
	Content: FormContent,
	Actions: FormActions,
});
