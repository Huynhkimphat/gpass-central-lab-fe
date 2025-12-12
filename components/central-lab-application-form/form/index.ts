import { CentralLabFormRoot } from "./CentralLabForm";
import { FormActions } from "./FormActions";
import { FormContent } from "./FormContent";

export { useCentralLabFormContext } from "./CentralLabForm";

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
