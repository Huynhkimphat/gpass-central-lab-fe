import z from "zod";
import { REQUIRED_MESSAGE } from "@/body/central-lab-application-form/utils";

export const step3OptionSchema = z.object({
	testMethod: z.enum(["lab", "customer"], REQUIRED_MESSAGE),
	remark: z
		.string()
		.trim()
		.max(1000, "Remark must be less than 1000 characters")
		.optional()
		.or(z.literal("")),
	payment: z.enum(
		["cash", "cheque", "credit-card", "credit", "transfer"],
		REQUIRED_MESSAGE,
	),
});

export type Step3OptionData = z.infer<typeof step3OptionSchema>;
