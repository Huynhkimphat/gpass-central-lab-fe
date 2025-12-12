"use client";

import { useFormContext } from "react-hook-form";
import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { StepContainer } from "@/components/central-lab-application-form/step-container";
import {
	RadioGroupController,
	TextareaController,
} from "@/components/form-controllers";
import type { CentralLabApplicationData } from "../../schema";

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
					<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
						<Radio.Root value="lab">
							<Radio.Indicator />
						</Radio.Root>
						Laboratory Method
					</Field.Label>
					<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
						<Radio.Root value="customer">
							<Radio.Indicator />
						</Radio.Root>
						Customer Method
					</Field.Label>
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
					<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
						<Radio.Root value="cash">
							<Radio.Indicator />
						</Radio.Root>
						Cash
					</Field.Label>
					<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
						<Radio.Root value="cheque">
							<Radio.Indicator />
						</Radio.Root>
						Cheque
					</Field.Label>
					<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
						<Radio.Root value="credit-card">
							<Radio.Indicator />
						</Radio.Root>
						Credit Card
					</Field.Label>
					<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
						<Radio.Root value="credit">
							<Radio.Indicator />
						</Radio.Root>
						Credit
					</Field.Label>
					<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
						<Radio.Root value="transfer">
							<Radio.Indicator />
						</Radio.Root>
						Transfer
					</Field.Label>
				</RadioGroupController>
			</div>
		</StepContainer>
	);
};
