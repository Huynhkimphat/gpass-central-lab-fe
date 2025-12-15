import z from "zod";
import { REQUIRED_MESSAGE } from "@/body/central-lab-application-form/utils";

const objectives = [
	"thai-fda-submit",
	"general-information",
	"research",
	"health-certificate",
	"domestic-consume",
	"export-to-country",
	"other",
];

const moreInformation = [
	"show-standard-limitation",
	"show-standard-values-and-statement-of-conformity",
	"the-measurement-uncertainty",
];

const containerAfterTested = ["sample-return", "container-return", "no-return"];

const temperatureAtSampleReceived = ["room", "chilled", "frozen"];
const sampleDeliveryMeans = [
	"clt-staff-pickup",
	"clt-staff-sampling",
	"hand",
	"logistic",
	"other",
];

export const step2SampleSchema = z
	.object({
		objectives: z.enum(objectives, REQUIRED_MESSAGE),
		objectivesOther: z.string().trim().optional(),
		moreInformation: z.enum(moreInformation).optional(),
		standardLimitation: z.string().trim().optional(),
		containerAfterTested: z.enum(containerAfterTested, REQUIRED_MESSAGE),
		temperatureAtSampleReceived: z.enum(
			temperatureAtSampleReceived,
			REQUIRED_MESSAGE,
		),
		sampleDeliveryMeans: z.enum(sampleDeliveryMeans, REQUIRED_MESSAGE),
		sampleDeliveryMeansOther: z.string().trim().optional(),
		sampleList: z
			.array(
				z.object({
					sampleName: z.string().trim().min(1, REQUIRED_MESSAGE),
					customerCode: z.string().trim().min(1, REQUIRED_MESSAGE),
					quantityPerContainer: z.number().min(1, REQUIRED_MESSAGE),
					containerUnit: z.string().trim().min(1, REQUIRED_MESSAGE),
					totalContainer: z.number().min(1, REQUIRED_MESSAGE),
					sampleCondition: z.enum(["normal", "special"], REQUIRED_MESSAGE),
					testItem: z.string().trim().min(1, REQUIRED_MESSAGE),
				}),
			)
			.min(1, "At least one sample is required"),
	})
	.refine(
		(data) => {
			if (data.objectives === "other") {
				return data.objectivesOther && data.objectivesOther.trim().length > 0;
			}
			return true;
		},
		{
			message: REQUIRED_MESSAGE,
			path: ["objectivesOther"],
		},
	)
	.refine(
		(data) => {
			if (data.moreInformation === "show-standard-limitation") {
				return (
					data.standardLimitation && data.standardLimitation.trim().length > 0
				);
			}
			return true;
		},
		{
			message: REQUIRED_MESSAGE,
			path: ["standardLimitation"],
		},
	)
	.refine(
		(data) => {
			if (data.sampleDeliveryMeans === "other") {
				return (
					data.sampleDeliveryMeansOther &&
					data.sampleDeliveryMeansOther.trim().length > 0
				);
			}
			return true;
		},
		{
			message: REQUIRED_MESSAGE,
			path: ["sampleDeliveryMeansOther"],
		},
	);

export type Step2SampleData = z.infer<typeof step2SampleSchema>;
