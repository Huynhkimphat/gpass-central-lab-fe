"use client";

import * as Field from "@/components/base-ui-form/field";
import { FieldError } from "@/components/base-ui-form/field";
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
				<Field.Root
					name="step3Option.testMethod"
					invalid={!!errors?.["step3Option.testMethod"]}
				>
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
					<FieldError>{errors?.["step3Option.testMethod"]}</FieldError>
				</Field.Root>

				{/* Remark */}
				<Field.Root
					name="step3Option.remark"
					invalid={!!errors?.["step3Option.remark"]}
				>
					<Field.Label>Remark</Field.Label>
					<Textarea
						name="step3Option.remark"
						placeholder="Enter any remarks (max 1000 characters)"
						maxLength={1000}
						rows={6}
					/>
					<FieldError>{errors?.["step3Option.remark"]}</FieldError>
				</Field.Root>

				{/* Payment */}
				<Field.Root
					name="step3Option.payment"
					invalid={!!errors?.["step3Option.payment"]}
				>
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
					<FieldError>{errors?.["step3Option.payment"]}</FieldError>
				</Field.Root>
			</div>
		</StepContainer>
	);
};
