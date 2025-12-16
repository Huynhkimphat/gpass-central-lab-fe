"use client";

import { useFormContext } from "react-hook-form";
import {
	paymentOptions,
	testMethodOptions,
} from "@/body/central-lab-application-form/form-options";
import type { CentralLabApplicationData } from "@/body/central-lab-application-form/schema";
import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { StepContainer } from "@/components/central-lab-application-form/step-container";
import {
	RadioGroupController,
	TextareaController,
} from "@/components/form-controllers";

export const Step3Option = () => {
	const { control } = useFormContext<CentralLabApplicationData>();

	return (
		<StepContainer title="Option" description="Please select your preferences">
			<div className="space-y-7">
				{/* Test Method */}
				<RadioGroupController
					name="step3Option.testMethod"
					control={control}
					label="Test Method"
					required
					className="sm:flex-row sm:gap-8"
				>
					{testMethodOptions.map((option) => (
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

				{/* Remark */}
				<TextareaController
					name="step3Option.remark"
					control={control}
					label="Remark"
					placeholder="Enter any remarks (max 1000 characters)"
					maxLength={1000}
					rows={6}
				/>

				{/* Payment */}
				<RadioGroupController
					name="step3Option.payment"
					control={control}
					label="Payment"
					required
				>
					{paymentOptions.map((option) => (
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
			</div>
		</StepContainer>
	);
};
