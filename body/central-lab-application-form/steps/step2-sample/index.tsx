"use client";

import { Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import type { CentralLabApplicationData } from "@/body/central-lab-application-form/schema";
import { Button } from "@/components/base-ui-form/button";
import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { SampleListItem } from "@/components/central-lab-application-form/sample-list-item";
import { StepContainer } from "@/components/central-lab-application-form/step-container";
import {
	RadioGroupController,
	TextareaController,
} from "@/components/form-controllers";

const objectivesOptions = [
	{ value: "thai-fda-submit", label: "Thai FDA Submit" },
	{ value: "general-information", label: "General Information" },
	{ value: "research", label: "Research" },
	{ value: "health-certificate", label: "Health Certificate" },
	{ value: "domestic-consume", label: "Domestic Consume" },
	{ value: "export-to-country", label: "Export to Country" },
	{ value: "other", label: "Other" },
];
const moreInformationOptions = [
	{
		value: "show-standard-limitation",
		label: "Show Standard Limitation (please specify)",
	},
	{
		value: "show-standard-values-and-statement-of-conformity",
		label: "Show Standard Values and Statement of Conformity (Charge)",
	},
	{
		value: "the-measurement-uncertainty",
		label: "The Measurement Uncertainty (Charge)",
	},
];
const containerAfterTestedOptions = [
	{
		value: "sample-return",
		label: "Sample Return (Within 15 days after sample submission)",
	},
	{ value: "container-return", label: "Container Return Only" },
	{ value: "no-return", label: "No Return" },
];

const temperatureAtSampleReceivedOptions = [
	{ value: "room", label: "Room Temperature" },
	{ value: "chilled", label: "Chilled" },
	{ value: "frozen", label: "Frozen" },
];
const sampleDeliveryMeansOptions = [
	{ value: "clt-staff-pickup", label: "Pickup by CLT Staff" },
	{ value: "clt-staff-sampling", label: "By CLT Staff Sampling" },
	{ value: "hand", label: "By Hand" },
	{ value: "logistic", label: "By Logistic" },
	{ value: "other", label: "Other" },
];

export const Step2Sample = () => {
	const { control, watch } = useFormContext<CentralLabApplicationData>();

	// Watch conditional fields
	const objectives = watch("step2Sample.objectives");
	const moreInformation = watch("step2Sample.moreInformation");
	const sampleDeliveryMeans = watch("step2Sample.sampleDeliveryMeans");

	// useFieldArray for sample list
	const { fields, append, remove } = useFieldArray({
		control,
		name: "step2Sample.sampleList",
	});

	const handleAddSample = () => {
		append({
			sampleName: "",
			customerCode: "",
			quantityPerContainer: 1,
			containerUnit: "",
			totalContainer: 1,
			sampleCondition: "normal" as "normal" | "special",
			testItem: "",
		});
	};

	const handleRemoveSample = (index: number) => {
		if (fields.length > 1) {
			remove(index);
		}
	};

	return (
		<StepContainer
			title="Sample"
			description="Please provide sample information"
		>
			{/* Objective */}
			<RadioGroupController
				name="step2Sample.objectives"
				control={control}
				label="Objective"
				required
				className="md:grid md:grid-cols-2 md:gap-x-4"
			>
				{objectivesOptions.map((option) => (
					<Field.Item key={option.value}>
						<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
							<Radio.Root value={option.value}>
								<Radio.Indicator />
							</Radio.Root>
							{option.label}
						</Field.Label>
					</Field.Item>
				))}
			</RadioGroupController>

			{objectives === "other" && (
				<TextareaController
					name="step2Sample.objectivesOther"
					control={control}
					label="Please specify"
					required
					placeholder="Enter other objective (max 500 characters)"
					maxLength={500}
				/>
			)}

			{/* More Information */}
			<RadioGroupController
				name="step2Sample.moreInformation"
				control={control}
				label="More Information"
			>
				{moreInformationOptions.map((option) => (
					<Field.Item key={option.value}>
						<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
							<Radio.Root value={option.value}>
								<Radio.Indicator />
							</Radio.Root>
							{option.label}
						</Field.Label>
					</Field.Item>
				))}
			</RadioGroupController>

			{moreInformation === "show-standard-limitation" && (
				<TextareaController
					name="step2Sample.standardLimitation"
					control={control}
					label="Standard Limitation"
					required
					placeholder="Enter standard limitation (max 500 characters)"
					maxLength={500}
				/>
			)}

			{/* Container After Tested */}
			<RadioGroupController
				name="step2Sample.containerAfterTested"
				control={control}
				label="Container After Tested"
				required
			>
				{containerAfterTestedOptions.map((option) => (
					<Field.Item key={option.value}>
						<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
							<Radio.Root value={option.value}>
								<Radio.Indicator />
							</Radio.Root>
							{option.label}
						</Field.Label>
					</Field.Item>
				))}
			</RadioGroupController>

			{/* Temperature at Sample Received */}
			<RadioGroupController
				name="step2Sample.temperatureAtSampleReceived"
				control={control}
				label="Temperature at Sample Received"
				required
				className="sm:flex-row sm:gap-4"
			>
				{temperatureAtSampleReceivedOptions.map((option) => (
					<Field.Item key={option.value}>
						<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
							<Radio.Root value={option.value}>
								<Radio.Indicator />
							</Radio.Root>
							{option.label}
						</Field.Label>
					</Field.Item>
				))}
			</RadioGroupController>

			{/* Sample Delivery Means */}
			<RadioGroupController
				name="step2Sample.sampleDeliveryMeans"
				control={control}
				label="Sample Delivery Means"
				required
			>
				{sampleDeliveryMeansOptions.map((option) => (
					<Field.Item key={option.value}>
						<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
							<Radio.Root value={option.value}>
								<Radio.Indicator />
							</Radio.Root>
							{option.label}
						</Field.Label>
					</Field.Item>
				))}
			</RadioGroupController>

			{sampleDeliveryMeans === "other" && (
				<TextareaController
					name="step2Sample.sampleDeliveryMeansOther"
					control={control}
					label="Please specify"
					required
					placeholder="Enter other delivery means (max 500 characters)"
					maxLength={500}
				/>
			)}

			{/* Sample List */}
			<div className="space-y-4">
				<div className="flex items-center justify-between">
					<h3 className="text-lg font-semibold text-gray-900">
						Sample List <span className="text-red-500">*</span>
					</h3>
					<Button
						type="button"
						onClick={handleAddSample}
						className="bg-green-600 text-white hover:bg-green-700 border-green-600"
					>
						<Plus className="size-4 mr-2" /> Add Sample
					</Button>
				</div>

				<div className="space-y-4">
					{fields.map((field, index) => (
						<SampleListItem
							key={field.id}
							index={index}
							onRemove={() => handleRemoveSample(index)}
						/>
					))}
				</div>
			</div>
		</StepContainer>
	);
};
