"use client";

import { Plus } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/base-ui-form/button";
import * as Field from "@/components/base-ui-form/field";
import { FieldError } from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { RadioGroup } from "@/components/base-ui-form/radio-group";
import { Textarea } from "@/components/base-ui-form/textarea";
import { SampleListItem } from "../../../../components/central-lab-application-form/sample-list-item";
import { StepContainer } from "../../../../components/central-lab-application-form/step-container";

interface Step2Props {
	errors?: Record<string, string>;
}

export const Step2Sample = ({ errors }: Step2Props) => {
	const [objectives, setObjectives] = React.useState<string>("");
	const [moreInformation, setMoreInformation] = React.useState<string>("");
	const [sampleDeliveryMeans, setSampleDeliveryMeans] =
		React.useState<string>("");
	const [sampleCount, setSampleCount] = React.useState(1);
	const [sampleKeys, setSampleKeys] = React.useState<string[]>(["sample-0"]);

	const handleAddSample = () => {
		setSampleCount((prev) => prev + 1);
		setSampleKeys((prev) => [...prev, `sample-${Date.now()}`]);
	};

	const handleRemoveSample = () => {
		if (sampleCount > 1) {
			setSampleCount((prev) => prev - 1);
			setSampleKeys((prev) => prev.slice(0, -1));
		}
	};

	return (
		<StepContainer
			title="Sample"
			description="Please provide sample information"
		>
			{/* Objective */}
			<Field.Root
				name="step2Sample.objectives"
				invalid={!!errors?.["step2Sample.objectives"]}
			>
				<Field.Label>
					Objective <span className="text-red-500">*</span>
				</Field.Label>
				<RadioGroup
					name="step2Sample.objectives"
					required
					onValueChange={(value: unknown) => setObjectives(value as string)}
					className="md:grid md:grid-cols-2 md:gap-x-4"
				>
					<Field.Label>
						<Radio.Root value="thai-fda-submit">
							<Radio.Indicator />
						</Radio.Root>
						Thai FDA Submit
					</Field.Label>
					<Field.Label>
						<Radio.Root value="general-information">
							<Radio.Indicator />
						</Radio.Root>
						General Information
					</Field.Label>
					<Field.Label>
						<Radio.Root value="research">
							<Radio.Indicator />
						</Radio.Root>
						Research
					</Field.Label>
					<Field.Label>
						<Radio.Root value="health-certificate">
							<Radio.Indicator />
						</Radio.Root>
						Health Certificate
					</Field.Label>
					<Field.Label>
						<Radio.Root value="domestic-consume">
							<Radio.Indicator />
						</Radio.Root>
						Domestic Consume
					</Field.Label>
					<Field.Label>
						<Radio.Root value="export-to-country">
							<Radio.Indicator />
						</Radio.Root>
						Export to Country
					</Field.Label>
					<Field.Label>
						<Radio.Root value="other">
							<Radio.Indicator />
						</Radio.Root>
						Other
					</Field.Label>
				</RadioGroup>
				<FieldError>{errors?.["step2Sample.objectives"]}</FieldError>
			</Field.Root>

			{objectives === "other" && (
				<Field.Root
					name="step2Sample.objectivesOther"
					invalid={!!errors?.["step2Sample.objectivesOther"]}
				>
					<Field.Label>
						Please specify <span className="text-red-500">*</span>
					</Field.Label>
					<Textarea
						name="step2Sample.objectivesOther"
						placeholder="Enter other objective (max 500 characters)"
						maxLength={500}
						required
					/>
					<FieldError>{errors?.["step2Sample.objectivesOther"]}</FieldError>
				</Field.Root>
			)}

			{/* More Information */}
			<Field.Root>
				<Field.Label>More Information</Field.Label>
				<RadioGroup
					name="step2Sample.moreInformation"
					onValueChange={(value: unknown) =>
						setMoreInformation(value as string)
					}
				>
					<Field.Label>
						<Radio.Root value="show-standard-limitation">
							<Radio.Indicator />
						</Radio.Root>
						Show Standard Limitation (please specify)
					</Field.Label>
					<Field.Label>
						<Radio.Root value="show-standard-values-and-statement-of-conformity">
							<Radio.Indicator />
						</Radio.Root>
						Show Standard Values and Statement of Conformity (Charge)
					</Field.Label>
					<Field.Label>
						<Radio.Root value="the-measurement-uncertainty">
							<Radio.Indicator />
						</Radio.Root>
						The Measurement Uncertainty (Charge)
					</Field.Label>
				</RadioGroup>
			</Field.Root>

			{moreInformation === "show-standard-limitation" && (
				<Field.Root
					name="step2Sample.standardLimitation"
					invalid={!!errors?.["step2Sample.standardLimitation"]}
				>
					<Field.Label>
						Standard Limitation <span className="text-red-500">*</span>
					</Field.Label>
					<Textarea
						name="step2Sample.standardLimitation"
						placeholder="Enter standard limitation (max 500 characters)"
						maxLength={500}
						required
					/>
					<FieldError>{errors?.["step2Sample.standardLimitation"]}</FieldError>
				</Field.Root>
			)}

			{/* Container After Tested */}
			<Field.Root
				name="step2Sample.containerAfterTested"
				invalid={!!errors?.["step2Sample.containerAfterTested"]}
			>
				<Field.Label>
					Container After Tested <span className="text-red-500">*</span>
				</Field.Label>
				<RadioGroup name="step2Sample.containerAfterTested" required>
					<Field.Label>
						<Radio.Root value="sample-return">
							<Radio.Indicator />
						</Radio.Root>
						Sample Return (Within 15 days after sample submission)
					</Field.Label>
					<Field.Label>
						<Radio.Root value="container-return">
							<Radio.Indicator />
						</Radio.Root>
						Container Return Only
					</Field.Label>
					<Field.Label>
						<Radio.Root value="no-return">
							<Radio.Indicator />
						</Radio.Root>
						No Return
					</Field.Label>
				</RadioGroup>
				<FieldError>{errors?.["step2Sample.containerAfterTested"]}</FieldError>
			</Field.Root>

			{/* Temperature at Sample Received */}
			<Field.Root
				name="step2Sample.temperatureAtSampleReceived"
				invalid={!!errors?.["step2Sample.temperatureAtSampleReceived"]}
			>
				<Field.Label>
					Temperature at Sample Received <span className="text-red-500">*</span>
				</Field.Label>
				<RadioGroup
					name="step2Sample.temperatureAtSampleReceived"
					required
					className="sm:flex-row sm:gap-4"
				>
					<Field.Label>
						<Radio.Root value="room">
							<Radio.Indicator />
						</Radio.Root>
						Room Temperature
					</Field.Label>
					<Field.Label>
						<Radio.Root value="chilled">
							<Radio.Indicator />
						</Radio.Root>
						Chilled
					</Field.Label>
					<Field.Label>
						<Radio.Root value="frozen">
							<Radio.Indicator />
						</Radio.Root>
						Frozen
					</Field.Label>
				</RadioGroup>
				<FieldError>
					{errors?.["step2Sample.temperatureAtSampleReceived"]}
				</FieldError>
			</Field.Root>

			{/* Sample Delivery Means */}
			<Field.Root
				name="step2Sample.sampleDeliveryMeans"
				invalid={!!errors?.["step2Sample.sampleDeliveryMeans"]}
			>
				<Field.Label>
					Sample Delivery Means <span className="text-red-500">*</span>
				</Field.Label>
				<RadioGroup
					name="step2Sample.sampleDeliveryMeans"
					required
					onValueChange={(value: unknown) =>
						setSampleDeliveryMeans(value as string)
					}
				>
					<Field.Label>
						<Radio.Root value="clt-staff-pickup">
							<Radio.Indicator />
						</Radio.Root>
						Pickup by CLT Staff
					</Field.Label>
					<Field.Label>
						<Radio.Root value="clt-staff-sampling">
							<Radio.Indicator />
						</Radio.Root>
						By CLT Staff Sampling
					</Field.Label>
					<Field.Label>
						<Radio.Root value="hand">
							<Radio.Indicator />
						</Radio.Root>
						By Hand
					</Field.Label>
					<Field.Label>
						<Radio.Root value="logistic">
							<Radio.Indicator />
						</Radio.Root>
						By Logistic
					</Field.Label>
					<Field.Label>
						<Radio.Root value="other">
							<Radio.Indicator />
						</Radio.Root>
						Other
					</Field.Label>
				</RadioGroup>
				<FieldError>{errors?.["step2Sample.sampleDeliveryMeans"]}</FieldError>
			</Field.Root>

			{sampleDeliveryMeans === "other" && (
				<Field.Root
					name="step2Sample.sampleDeliveryMeansOther"
					invalid={!!errors?.["step2Sample.sampleDeliveryMeansOther"]}
				>
					<Field.Label>
						Please specify <span className="text-red-500">*</span>
					</Field.Label>
					<Textarea
						name="step2Sample.sampleDeliveryMeansOther"
						placeholder="Enter other delivery means (max 500 characters)"
						maxLength={500}
						required
					/>
					<FieldError>
						{errors?.["step2Sample.sampleDeliveryMeansOther"]}
					</FieldError>
				</Field.Root>
			)}

			{/* Sample List */}
			<Field.Root
				name="step2Sample.sampleList"
				invalid={!!errors?.["step2Sample.sampleList"]}
			>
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

					<FieldError>{errors?.["step2Sample.sampleList"]}</FieldError>

					<div className="space-y-4">
						{sampleKeys.map((key, index) => (
							<SampleListItem
								key={key}
								index={index}
								onRemove={handleRemoveSample}
								errors={errors}
							/>
						))}
					</div>
				</div>
			</Field.Root>
		</StepContainer>
	);
};
