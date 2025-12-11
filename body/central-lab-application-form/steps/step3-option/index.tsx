"use client";

import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import { RadioGroup } from "@/components/base-ui-form/radio-group";
import { Textarea } from "@/components/base-ui-form/textarea";
import { StepContainer } from "../../../../components/central-lab-application-form/step-container";

interface Step3Props {
	errors?: Record<string, string>;
}

export const Step3Option = ({ errors }: Step3Props) => {
	return (
		<StepContainer title="Option" description="Please select your preferences">
			<div className="space-y-6">
				{/* Test Method */}
				<Field.Root>
					<Field.Label>
						Test Method <span className="text-red-500">*</span>
					</Field.Label>
					<RadioGroup
						name="step3Option.testMethod"
						required
						className="sm:flex-row sm:gap-4"
					>
						<Field.Label>
							<Radio.Root value="lab">
								<Radio.Indicator />
							</Radio.Root>
							Laboratory Method
						</Field.Label>
						<Field.Label>
							<Radio.Root value="customer">
								<Radio.Indicator />
							</Radio.Root>
							Customer Method
						</Field.Label>
					</RadioGroup>
					{errors?.["step3Option.testMethod"] && (
						<p className="text-sm text-red-600">
							{errors["step3Option.testMethod"]}
						</p>
					)}
				</Field.Root>

				{/* Remark */}
				<Field.Root>
					<Field.Label>Remark</Field.Label>
					<Textarea
						name="step3Option.remark"
						placeholder="Enter any remarks (max 1000 characters)"
						maxLength={1000}
						rows={6}
					/>
					{errors?.["step3Option.remark"] && (
						<p className="text-sm text-red-600">
							{errors["step3Option.remark"]}
						</p>
					)}
				</Field.Root>

				{/* Payment */}
				<Field.Root>
					<Field.Label>
						Payment <span className="text-red-500">*</span>
					</Field.Label>
					<RadioGroup name="step3Option.payment" required>
						<Field.Label>
							<Radio.Root value="cash">
								<Radio.Indicator />
							</Radio.Root>
							Cash
						</Field.Label>
						<Field.Label>
							<Radio.Root value="cheque">
								<Radio.Indicator />
							</Radio.Root>
							Cheque
						</Field.Label>
						<Field.Label>
							<Radio.Root value="credit-card">
								<Radio.Indicator />
							</Radio.Root>
							Credit Card
						</Field.Label>
						<Field.Label>
							<Radio.Root value="credit">
								<Radio.Indicator />
							</Radio.Root>
							Credit
						</Field.Label>
						<Field.Label>
							<Radio.Root value="transfer">
								<Radio.Indicator />
							</Radio.Root>
							Transfer
						</Field.Label>
					</RadioGroup>
					{errors?.["step3Option.payment"] && (
						<p className="text-sm text-red-600">
							{errors["step3Option.payment"]}
						</p>
					)}
				</Field.Root>
			</div>
		</StepContainer>
	);
};
