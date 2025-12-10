import z from "zod";
import { REQUIRED_MESSAGE } from "../../utils";

const objectives = [
	"thai-fda-submit",
	"general-information",
	"research",
	"health-certificate",
	"domestic-consume",
	"export-to-country",
	"Other",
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

export const step2SampleSchema = z.object({
	objectives: z.enum(objectives, REQUIRED_MESSAGE),
	moreInformation: z.enum(moreInformation).optional(),
	standardLimitation: z.string().optional(), // TODO: Update validation rule here
	containerAfterTested: z.enum(containerAfterTested, REQUIRED_MESSAGE),
	temperatureAtSampleReceived: z.enum(
		temperatureAtSampleReceived,
		REQUIRED_MESSAGE,
	),
	sampleDeliveryMeans: z.enum(sampleDeliveryMeans, REQUIRED_MESSAGE),
	sampleDeliveryMeansOther: z.string().optional(), // TODO: Update validation rule here
	sampleList: z.array(
		// TODO: Update validation rule: at least one sample
		z.object({
			sampleName: z.string().trim().min(1, REQUIRED_MESSAGE),
			quantityPerContainer: z.number().min(1, REQUIRED_MESSAGE),
			totalContainer: z.number().min(1, REQUIRED_MESSAGE),
			testItem: z.string().trim().min(1, REQUIRED_MESSAGE),
			unitOfTesting: z.string().trim().min(1, REQUIRED_MESSAGE),
		}),
	),
});

export type Step2SampleData = z.infer<typeof step2SampleSchema>;
