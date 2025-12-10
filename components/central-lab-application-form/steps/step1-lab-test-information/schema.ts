import z from "zod";
import { phoneNumberRegex } from "@/lib/constant";
import { REQUIRED_MESSAGE } from "../../utils";

const centralLabEnum = [
	"bangkok",
	"chiang-mai",
	"khon-kaen",
	"songkhla",
	"chachoengsao",
	"samut-sakhon",
];

export const step1LabTestInformationSchema = z.object({
	centralLab: z.enum(centralLabEnum, "Please select at least one Central Lab"),
	companyNameEn: z.string().trim().min(1, REQUIRED_MESSAGE),
	companyNameTh: z.string().trim().min(1, REQUIRED_MESSAGE),
	companyAddressEn: z.string().trim().min(1, REQUIRED_MESSAGE),
	companyAddressTh: z.string().trim().min(1, REQUIRED_MESSAGE),

	taxCompanyName: z.string().trim().min(1, REQUIRED_MESSAGE),
	taxCompanyAddress: z.string().trim().min(1, REQUIRED_MESSAGE),
	taxIdentificationNumber: z
		.string()
		.regex(/^[0-9]{13}$/, "Invalid tax identification number"),
	branchName: z.string().trim().min(1, REQUIRED_MESSAGE),

	requiredReportIn: z.array(z.enum(["en", "th"], REQUIRED_MESSAGE)),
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
	contactPersonFax: z.string().trim().optional(), // TODO: Update validation rule here
	contactPersonMobile: z
		.string()
		.trim()
		.regex(phoneNumberRegex, "Invalid phone number")
		.optional(),
	contactPersonLineId: z.string().trim().optional(), // TODO: Update validation rule here
	contactPersonEmail: z
		.string()
		.trim()
		.email("Invalid email address")
		.optional(), // TODO: Update validation rule here
});

export type Step1LabTestInformationData = z.infer<
	typeof step1LabTestInformationSchema
>;
