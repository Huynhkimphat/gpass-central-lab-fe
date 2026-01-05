"use client";

import { Loader2, Plus } from "lucide-react";
import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import {
	containerAfterTestedOptions,
	moreInformationOptions,
	objectivesOptions,
	sampleDeliveryMeansOptions,
	temperatureAtSampleReceivedOptions,
} from "@/body/central-lab-application-form/form-options";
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
import { SampleCondition } from "@/types/central-lab-form";

export const Step2Sample = () => {
	const { control, watch } = useFormContext<CentralLabApplicationData>();
	const [isAdding, setIsAdding] = useState(false);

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
		if (isAdding) return;

		setIsAdding(true);

		append({
			sampleName: "",
			customerCode: "",
			quantityPerContainer: 1,
			containerUnit: "",
			totalContainer: 1,
			sampleCondition: SampleCondition.NORMAL,
			testItem: "",
		});

		setTimeout(() => {
			setIsAdding(false);
		}, 300);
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
						<Field.Label className="cla-field-value flex items-center gap-2 cursor-pointer">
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
						<Field.Label className="cla-field-value flex items-center cursor-pointer">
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
						<Field.Label className="cla-field-value flex items-center cursor-pointer">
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
				className="sm:flex-row sm:gap-8"
			>
				{temperatureAtSampleReceivedOptions.map((option) => (
					<Field.Item key={option.value}>
						<Field.Label className="cla-field-value flex items-center cursor-pointer">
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
						<Field.Label className="cla-field-value flex items-center cursor-pointer">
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
						disabled={isAdding}
						className="bg-white text-primary hover:bg-blue-100 border-primary p-2 transition-all duration-200"
					>
						{isAdding ? (
							<Loader2 className="size-5 mr-2 animate-spin" />
						) : (
							<Plus className="size-5 mr-2" />
						)}
						Add Sample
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
