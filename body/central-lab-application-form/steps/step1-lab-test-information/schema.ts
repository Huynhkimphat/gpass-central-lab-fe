import z from "zod";
import { REQUIRED_MESSAGE } from "@/body/central-lab-application-form/utils";
import { phoneNumberRegex } from "@/lib/constant";

const centralLabEnum = [
	"bangkok",
	"chiang-mai",
	"khon-kaen",
	"songkhla",
	"chachoengsao",
	"samut-sakhon",
];

export const step1LabTestInformationSchema = z
	.object({
		centralLabBranch: z.enum(
			centralLabEnum,
			"Please select at least one Central Lab",
		),
		companyNameEn: z
			.string()
			.trim()
			.min(1, REQUIRED_MESSAGE)
			.refine((val) => !/\d/.test(val), {
				message: "Company name cannot contain numbers",
			}),
		companyNameTh: z.string().trim().min(1, REQUIRED_MESSAGE),
		companyAddressEn: z.string().trim().min(1, REQUIRED_MESSAGE),
		companyAddressTh: z.string().trim().min(1, REQUIRED_MESSAGE),

		taxCompanyName: z.string().trim().min(1, REQUIRED_MESSAGE),
		taxCompanyAddress: z.string().trim().min(1, REQUIRED_MESSAGE),
		taxIdentificationNumber: z
			.string()
			.regex(/^[0-9]{13}$/, "Invalid tax identification number"),
		branchName: z.string().trim().min(1, REQUIRED_MESSAGE),

		requiredReportIn: z
			.array(z.enum(["en", "th"], REQUIRED_MESSAGE))
			.min(1, REQUIRED_MESSAGE),
		originalTRTransfer: z.boolean(),
		byPost: z.enum(
			["report-address", "invoice-address", "other"],
			REQUIRED_MESSAGE,
		),
		byPostAddress: z.string().trim().optional(),
		trInform: z.enum(["email", "fax", "line"], REQUIRED_MESSAGE),

		contactPersonName: z.string().trim().min(1, REQUIRED_MESSAGE),
		contactPersonPotision: z.string().trim().optional(),
		contactPersonTel: z
			.string()
			.trim()
			.min(1, REQUIRED_MESSAGE)
			.regex(phoneNumberRegex, "Invalid phone number"),
		contactPersonFax: z.string().trim().optional(),
		contactPersonMobile: z
			.string()
			.trim()
			.regex(phoneNumberRegex, "Invalid phone number")
			.optional()
			.or(z.literal("")),
		contactPersonLineId: z.string().trim().optional(),
		contactPersonEmail: z
			.email("Invalid email address")
			.optional()
			.or(z.literal("")),
	})
	.refine(
		(data) => {
			if (data.byPost === "other") {
				return data.byPostAddress && data.byPostAddress.trim().length > 0;
			}
			return true;
		},
		{
			message: REQUIRED_MESSAGE,
			path: ["byPostAddress"],
		},
	)
	.refine(
		(data) => {
			if (data.trInform === "fax") {
				return data.contactPersonFax && data.contactPersonFax.trim().length > 0;
			}
			return true;
		},
		{
			message: REQUIRED_MESSAGE,
			path: ["contactPersonFax"],
		},
	)
	.refine(
		(data) => {
			if (data.trInform === "line") {
				return (
					data.contactPersonLineId && data.contactPersonLineId.trim().length > 0
				);
			}
			return true;
		},
		{
			message: REQUIRED_MESSAGE,
			path: ["contactPersonLineId"],
		},
	)
	.refine(
		(data) => {
			if (data.trInform === "email") {
				return (
					data.contactPersonEmail && data.contactPersonEmail.trim().length > 0
				);
			}
			return true;
		},
		{
			message: REQUIRED_MESSAGE,
			path: ["contactPersonEmail"],
		},
	);

export type Step1LabTestInformationData = z.infer<
	typeof step1LabTestInformationSchema
>;
