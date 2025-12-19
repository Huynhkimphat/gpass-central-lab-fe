import z from "zod";
import { step1LabTestInformationSchema } from "@/body/central-lab-application-form/steps/step1-lab-test-information/schema";
import { step2SampleSchema } from "@/body/central-lab-application-form/steps/step2-sample/schema";
import { step3OptionSchema } from "@/body/central-lab-application-form/steps/step3-option/schema";
import { step4SummaryAndSubmitSchema } from "@/body/central-lab-application-form/steps/step4-summary-and-submit/schema";

export const centralLabApplicationSchema = z.object({
	step1LabTestInformation: step1LabTestInformationSchema,
	step2Sample: step2SampleSchema,
	step3Option: step3OptionSchema,
	step4SummaryAndSubmit: step4SummaryAndSubmitSchema,
});

export type CentralLabApplicationData = z.infer<
	typeof centralLabApplicationSchema
>;

export const centralLabApplicationDefaultValues: CentralLabApplicationData = {
	step1LabTestInformation: {
		centralLabBranch: "bangkok",
		companyNameEn: "",
		companyNameTh: "",
		companyAddressEn: "",
		companyAddressTh: "",
		taxCompanyName: "",
		taxCompanyAddress: "",
		taxIdentificationNumber: "",
		branchName: "",
		requiredReportIn: [],
		originalTRTransfer: true,
		byPost: "report-address",
		byPostAddress: "",
		trInform: "email",
		contactPersonName: "",
		contactPersonPotision: "",
		contactPersonTel: "",
		contactPersonFax: "",
		contactPersonMobile: "",
		contactPersonLineId: "",
		contactPersonEmail: "",
	},
	step2Sample: {
		objectives: "thai-fda-submit",
		objectivesOther: "",
		moreInformation: "show-standard-limitation",
		standardLimitation: "",
		containerAfterTested: "sample-return",
		temperatureAtSampleReceived: "room",
		sampleDeliveryMeans: "clt-staff-pickup",
		sampleDeliveryMeansOther: "",
		sampleList: [
			{
				sampleName: "",
				customerCode: "",
				quantityPerContainer: 1,
				containerUnit: "",
				totalContainer: 1,
				sampleCondition: "normal",
				testItem: "",
			},
		],
	},
	step3Option: {
		testMethod: "lab",
		remark: "",
		payment: "cash",
	},
	step4SummaryAndSubmit: {
		sendBy: "",
	},
};
