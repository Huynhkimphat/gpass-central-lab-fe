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
