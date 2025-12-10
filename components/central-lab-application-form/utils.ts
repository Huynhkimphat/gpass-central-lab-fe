export const REQUIRED_MESSAGE = "This field is required";

/**
 * Utility to extract and structure form data
 */
export function getFormDataValue(formData: FormData) {
	const category = formData.get("category") as string;
	const comments = formData.get("comments") as string;

	return {
		fullName: formData.get("fullName") as string,
		email: formData.get("email") as string,
		address: {
			street: formData.get("street") as string,
			city: formData.get("city") as string,
			postalCode: formData.get("postalCode") as string,
		},
		applicationDetail: {
			applicationType: formData.get("applicationType") as string,
			category: category || undefined,
			processingPriority: formData.get("processingPriority") as string,
		},
		comments: comments || undefined,
	};
}
