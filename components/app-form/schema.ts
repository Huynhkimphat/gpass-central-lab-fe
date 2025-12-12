import z from "zod";

export type EnumApplicationType = "new" | "renewal" | "replacement";
export type EnumProcessingPriority = "standard" | "express" | "urgent";

export const registrationSchema = z.object({
	fullName: z
		.string()
		.min(1, "Full name is required")
		.max(100, "Full name must be at maximum 100 characters")
		.refine((val) => !/\d/.test(val), {
			message: "Full name cannot contain numbers",
		}),
	email: z.string().min(1, "Email is required").email("Invalid email address"),
	address: z.object({
		street: z.string().min(1, "Street is required"),
		city: z.string().min(1, "City is required"),
		postalCode: z.string().min(1, "Postal code is required"),
	}),
	applicationDetail: z.object({
		applicationType: z.enum(["new", "renewal", "replacement"], {
			message: "Please select an application type",
		}),
		category: z.string().optional(),
		processingPriority: z.enum(["standard", "express", "urgent"], {
			message: "Please select a processing priority",
		}),
	}),
	comments: z
		.string()
		.max(500, "Comments must be at maximum 500 characters")
		.optional(),
});

export type RegistrationData = z.infer<typeof registrationSchema>;
