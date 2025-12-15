"use client";

import { useFormContext } from "react-hook-form";
import type { CentralLabApplicationData } from "@/body/central-lab-application-form/schema";
import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { StepContainer } from "@/components/central-lab-application-form/step-container";
import {
	RadioGroupController,
	TextareaController,
} from "@/components/form-controllers";

const testMethodOptions = [
	{ value: "lab", label: "Laboratory Method" },
	{ value: "customer", label: "Customer Method" },
];

const paymentOptions = [
	{ value: "cash", label: "Cash" },
	{ value: "cheque", label: "Cheque" },
	{ value: "credit-card", label: "Credit Card" },
	{ value: "credit", label: "Credit" },
	{ value: "transfer", label: "Transfer" },
];

export const Step3Option = () => {
	const { control } = useFormContext<CentralLabApplicationData>();

	return (
		<StepContainer title="Option" description="Please select your preferences">
			<div className="space-y-6">
				{/* Test Method */}
				<RadioGroupController
					name="step3Option.testMethod"
					control={control}
					label="Test Method"
					required
					className="sm:flex-row sm:gap-4"
				>
					{testMethodOptions.map((option) => (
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
							<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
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
