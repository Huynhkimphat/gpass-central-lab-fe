import { useFormContext } from "react-hook-form";
import {
	byPostOptions,
	requiredReportInOptions,
	trInformOptions,
} from "@/body/central-lab-application-form/form-options";
import type { CentralLabApplicationData } from "@/body/central-lab-application-form/schema";
import * as Checkbox from "@/components/base-ui-form/checkbox";
import { CollapsibleSection } from "@/components/base-ui-form/collapsible-section";
import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import {
	CheckboxGroupController,
	InputController,
	RadioGroupController,
} from "@/components/form-controllers";
import { FormGrid } from "@/components/form-grid";

export const DeliverySection = () => {
	const { control, watch } = useFormContext<CentralLabApplicationData>();
	const byPost = watch("step1LabTestInformation.byPost");

	return (
		<CollapsibleSection title="Test Report" defaultOpen>
			<div className="space-y-4">
				<FormGrid columns={2}>
					<CheckboxGroupController
						name="step1LabTestInformation.requiredReportIn"
						control={control}
						label="Required Report In"
						description="(กรณีรายงานผล 2 ภาษา คิดค่าบริการ 100฿ / ฉลากโภชนาการ 100฿ (ไม่รวม VAT))"
						required
						className="sm:flex-row sm:gap-8"
					>
						{({ value, onChange }) => {
							const valueSet = new Set(value);
							return (
								<>
									{requiredReportInOptions.map((option) => (
										<Field.Item key={option.value}>
											<Field.Label className="cla-field-value flex items-center cursor-pointer">
												<Checkbox.Root
													value={option.value}
													checked={valueSet.has(option.value)}
													onCheckedChange={(checked) =>
														onChange(option.value, checked as boolean)
													}
												>
													<Checkbox.Indicator>✓</Checkbox.Indicator>
												</Checkbox.Root>
												{option.label}
											</Field.Label>
										</Field.Item>
									))}
								</>
							);
						}}
					</CheckboxGroupController>

					<RadioGroupController
						name="step1LabTestInformation.trInform"
						control={control}
						label="Test Report Inform via"
						required
						className="sm:flex-row sm:gap-8"
					>
						{trInformOptions.map((option) => (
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

					<RadioGroupController
						name="step1LabTestInformation.originalTRTransfer"
						control={control}
						label="Original TR Transfer"
						required
					>
						<Field.Label className="cla-field-value flex items-center gap-2 cursor-pointer">
							<Radio.Root value={true}>
								<Radio.Indicator />
							</Radio.Root>
							By hand
						</Field.Label>
					</RadioGroupController>

					<RadioGroupController
						name="step1LabTestInformation.byPost"
						control={control}
						label="By Post"
						required
					>
						{byPostOptions.map((option) => (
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
				</FormGrid>

				{byPost === "other" && (
					<InputController
						name="step1LabTestInformation.byPostAddress"
						control={control}
						label="Other Address"
						required
						placeholder="Enter other address"
					/>
				)}
			</div>
		</CollapsibleSection>
	);
};
