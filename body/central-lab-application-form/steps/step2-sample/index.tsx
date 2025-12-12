"use client";

import { Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/base-ui-form/button";
import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { SampleListItem } from "@/components/central-lab-application-form/sample-list-item";
import { StepContainer } from "@/components/central-lab-application-form/step-container";
import {
	RadioGroupController,
	TextareaController,
} from "@/components/form-controllers";
import type { CentralLabApplicationData } from "../../schema";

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
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="thai-fda-submit">
						<Radio.Indicator />
					</Radio.Root>
					Thai FDA Submit
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="general-information">
						<Radio.Indicator />
					</Radio.Root>
					General Information
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="research">
						<Radio.Indicator />
					</Radio.Root>
					Research
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="health-certificate">
						<Radio.Indicator />
					</Radio.Root>
					Health Certificate
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="domestic-consume">
						<Radio.Indicator />
					</Radio.Root>
					Domestic Consume
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="export-to-country">
						<Radio.Indicator />
					</Radio.Root>
					Export to Country
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="other">
						<Radio.Indicator />
					</Radio.Root>
					Other
				</Field.Label>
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
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="show-standard-limitation">
						<Radio.Indicator />
					</Radio.Root>
					Show Standard Limitation (please specify)
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="show-standard-values-and-statement-of-conformity">
						<Radio.Indicator />
					</Radio.Root>
					Show Standard Values and Statement of Conformity (Charge)
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="the-measurement-uncertainty">
						<Radio.Indicator />
					</Radio.Root>
					The Measurement Uncertainty (Charge)
				</Field.Label>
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
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="sample-return">
						<Radio.Indicator />
					</Radio.Root>
					Sample Return (Within 15 days after sample submission)
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="container-return">
						<Radio.Indicator />
					</Radio.Root>
					Container Return Only
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="no-return">
						<Radio.Indicator />
					</Radio.Root>
					No Return
				</Field.Label>
			</RadioGroupController>

			{/* Temperature at Sample Received */}
			<RadioGroupController
				name="step2Sample.temperatureAtSampleReceived"
				control={control}
				label="Temperature at Sample Received"
				required
				className="sm:flex-row sm:gap-4"
			>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="room">
						<Radio.Indicator />
					</Radio.Root>
					Room Temperature
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="chilled">
						<Radio.Indicator />
					</Radio.Root>
					Chilled
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="frozen">
						<Radio.Indicator />
					</Radio.Root>
					Frozen
				</Field.Label>
			</RadioGroupController>

			{/* Sample Delivery Means */}
			<RadioGroupController
				name="step2Sample.sampleDeliveryMeans"
				control={control}
				label="Sample Delivery Means"
				required
			>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="clt-staff-pickup">
						<Radio.Indicator />
					</Radio.Root>
					Pickup by CLT Staff
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="clt-staff-sampling">
						<Radio.Indicator />
					</Radio.Root>
					By CLT Staff Sampling
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="hand">
						<Radio.Indicator />
					</Radio.Root>
					By Hand
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="logistic">
						<Radio.Indicator />
					</Radio.Root>
					By Logistic
				</Field.Label>
				<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
					<Radio.Root value="other">
						<Radio.Indicator />
					</Radio.Root>
					Other
				</Field.Label>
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
						รายการตัวอย่าง / Sample List <span className="text-red-500">*</span>
					</h3>
					<Button
						type="button"
						onClick={handleAddSample}
						className="bg-green-600 text-white hover:bg-green-700 border-green-600"
					>
						<Plus className="size-4 mr-2" />+ เพิ่มตัวอย่าง / Add Sample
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
