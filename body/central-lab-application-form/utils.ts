export const REQUIRED_MESSAGE = "This field is required";

/**
 * Utility to extract and structure form data for Central Lab Application
 */
export function getFormDataValue(formData: FormData) {
	// Helper to get array values
	const getArray = <T extends string = string>(key: string): T[] => {
		return formData.getAll(key) as T[];
	};

	// Helper to get sample list
	const getSampleList = () => {
		const samples: {
			sampleName: string;
			customerCode: string;
			quantityPerContainer: number;
			containerUnit: string;
			totalContainer: number;
			sampleCondition: string;
			testItem: string;
		}[] = [];
		let index = 0;
		while (formData.has(`sampleList.${index}.sampleName`)) {
			samples.push({
				sampleName: formData.get(`sampleList.${index}.sampleName`) as string,
				customerCode: formData.get(
					`sampleList.${index}.customerCode`,
				) as string,
				quantityPerContainer: Number(
					formData.get(`sampleList.${index}.quantityPerContainer`),
				),
				containerUnit: formData.get(
					`sampleList.${index}.containerUnit`,
				) as string,
				totalContainer: Number(
					formData.get(`sampleList.${index}.totalContainer`),
				),
				sampleCondition: formData.get(
					`sampleList.${index}.sampleCondition`,
				) as string,
				testItem: formData.get(`sampleList.${index}.testItem`) as string,
			});
			index++;
		}
		return samples;
	};

	return {
		step1LabTestInformation: {
			centralLabBranch: formData.get(
				"step1LabTestInformation.centralLabBranch",
			) as string,
			companyNameEn: formData.get(
				"step1LabTestInformation.companyNameEn",
			) as string,
			companyNameTh: formData.get(
				"step1LabTestInformation.companyNameTh",
			) as string,
			companyAddressEn: formData.get(
				"step1LabTestInformation.companyAddressEn",
			) as string,
			companyAddressTh: formData.get(
				"step1LabTestInformation.companyAddressTh",
			) as string,
			taxCompanyName: formData.get(
				"step1LabTestInformation.taxCompanyName",
			) as string,
			taxCompanyAddress: formData.get(
				"step1LabTestInformation.taxCompanyAddress",
			) as string,
			taxIdentificationNumber: formData.get(
				"step1LabTestInformation.taxIdentificationNumber",
			) as string,
			branchName: formData.get("step1LabTestInformation.branchName") as string,
			requiredReportIn: getArray<"th" | "en">(
				"step1LabTestInformation.requiredReportIn",
			),
			originalTRTransfer:
				formData.get("step1LabTestInformation.originalTRTransfer") === "true",
			byPost: formData.get("step1LabTestInformation.byPost") as string,
			byPostAddress:
				(formData.get("step1LabTestInformation.byPostAddress") as string) ||
				undefined,
			trInform: formData.get("step1LabTestInformation.trInform") as string,
			contactPersonName: formData.get(
				"step1LabTestInformation.contactPersonName",
			) as string,
			contactPersonPotision:
				(formData.get(
					"step1LabTestInformation.contactPersonPotision",
				) as string) || undefined,
			contactPersonTel: formData.get(
				"step1LabTestInformation.contactPersonTel",
			) as string,
			contactPersonFax:
				(formData.get("step1LabTestInformation.contactPersonFax") as string) ||
				undefined,
			contactPersonMobile:
				(formData.get(
					"step1LabTestInformation.contactPersonMobile",
				) as string) || undefined,
			contactPersonLineId:
				(formData.get(
					"step1LabTestInformation.contactPersonLineId",
				) as string) || undefined,
			contactPersonEmail:
				(formData.get(
					"step1LabTestInformation.contactPersonEmail",
				) as string) || undefined,
		},
		step2Sample: {
			objectives: formData.get("step2Sample.objectives") as string,
			objectivesOther:
				(formData.get("step2Sample.objectivesOther") as string) || undefined,
			moreInformation:
				(formData.get("step2Sample.moreInformation") as string) || undefined,
			standardLimitation:
				(formData.get("step2Sample.standardLimitation") as string) || undefined,
			containerAfterTested: formData.get(
				"step2Sample.containerAfterTested",
			) as string,
			temperatureAtSampleReceived: formData.get(
				"step2Sample.temperatureAtSampleReceived",
			) as string,
			sampleDeliveryMeans: formData.get(
				"step2Sample.sampleDeliveryMeans",
			) as string,
			sampleDeliveryMeansOther:
				(formData.get("step2Sample.sampleDeliveryMeansOther") as string) ||
				undefined,
			sampleList: getSampleList(),
		},
		step3Option: {
			testMethod: formData.get("step3Option.testMethod") as string,
			remark: (formData.get("step3Option.remark") as string) || undefined,
			payment: formData.get("step3Option.payment") as string,
		},
		step4SummaryAndSubmit: {
			sendBy: formData.get("step4SummaryAndSubmit.sendBy") as string,
		},
	};
}
