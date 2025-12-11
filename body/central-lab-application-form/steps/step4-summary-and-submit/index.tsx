"use client";

import { Edit2 } from "lucide-react";
import * as React from "react";
import * as Field from "@/components/base-ui-form/field";
import { StepContainer } from "../../../../components/central-lab-application-form/step-container";
import type { CentralLabApplicationData } from "../../schema";

const INPUT_STYLES =
	"h-10 w-full rounded-md border border-gray-200 pl-3.5 text-base text-gray-900 focus:outline focus:outline-2 focus:-outline-offset-1 focus:outline-blue-800";

interface Step4Props {
	formData?: Partial<CentralLabApplicationData>;
	errors?: Record<string, string>;
	onEditStep?: (step: number) => void;
	isSubmitting?: boolean;
}

export const Step4SummaryAndSubmit = ({
	formData,
	errors,
	onEditStep,
	isSubmitting,
}: Step4Props) => {
	const handleEdit = (step: number) => {
		if (onEditStep) {
			onEditStep(step);
		}
	};

	return (
		<StepContainer
			title="Summary and Submit"
			description="Please review your information before submitting"
		>
			<div className="space-y-6">
				{/* Important Notice */}
				<div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
					<p className="text-sm text-gray-700">
						If you have any questions about the test results, please contact us
						within 7 days of receiving the test report.
					</p>
				</div>

				{/* Step 1 Summary */}
				<div className="border border-gray-200 rounded-lg p-4">
					<div className="flex items-center justify-between mb-3">
						<h3 className="text-lg font-semibold text-gray-900">
							Lab Test Information
						</h3>
						<button
							type="button"
							onClick={() => handleEdit(1)}
							className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
						>
							<Edit2 className="size-4" />
							Edit
						</button>
					</div>
					<div className="space-y-2 text-sm">
						{formData?.step1LabTestInformation && (
							<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
								<div>
									<span className="font-medium">Central Lab:</span>{" "}
									{formData.step1LabTestInformation.centralLabBranch}
								</div>
								<div>
									<span className="font-medium">Company (TH):</span>{" "}
									{formData.step1LabTestInformation.companyNameTh}
								</div>
								<div>
									<span className="font-medium">Company (EN):</span>{" "}
									{formData.step1LabTestInformation.companyNameEn}
								</div>
								<div>
									<span className="font-medium">Contact:</span>{" "}
									{formData.step1LabTestInformation.contactPersonName}
								</div>
							</div>
						)}
					</div>
				</div>

				{/* Step 2 Summary */}
				<div className="border border-gray-200 rounded-lg p-4">
					<div className="flex items-center justify-between mb-3">
						<h3 className="text-lg font-semibold text-gray-900">Sample</h3>
						<button
							type="button"
							onClick={() => handleEdit(2)}
							className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
						>
							<Edit2 className="size-4" />
							Edit
						</button>
					</div>
					<div className="space-y-2 text-sm">
						{formData?.step2Sample && (
							<>
								<div>
									<span className="font-medium">Objective:</span>{" "}
									{formData.step2Sample.objectives}
								</div>
								<div>
									<span className="font-medium">Samples:</span>{" "}
									{formData.step2Sample.sampleList?.length || 0} sample(s)
								</div>
							</>
						)}
					</div>
				</div>

				{/* Step 3 Summary */}
				<div className="border border-gray-200 rounded-lg p-4">
					<div className="flex items-center justify-between mb-3">
						<h3 className="text-lg font-semibold text-gray-900">Option</h3>
						<button
							type="button"
							onClick={() => handleEdit(3)}
							className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
						>
							<Edit2 className="size-4" />
							Edit
						</button>
					</div>
					<div className="space-y-2 text-sm">
						{formData?.step3Option && (
							<>
								<div>
									<span className="font-medium">Test Method:</span>{" "}
									{formData.step3Option.testMethod}
								</div>
								<div>
									<span className="font-medium">Payment:</span>{" "}
									{formData.step3Option.payment}
								</div>
								{formData.step3Option.remark && (
									<div>
										<span className="font-medium">Remark:</span>{" "}
										{formData.step3Option.remark}
									</div>
								)}
							</>
						)}
					</div>
				</div>

				{/* Send By Field */}
				<Field.Root>
					<Field.Label>
						Send By <span className="text-red-500">*</span>
					</Field.Label>
					<Field.Control
						name="step4SummaryAndSubmit.sendBy"
						placeholder="Enter your name (max 50 characters)"
						className={INPUT_STYLES}
						maxLength={50}
						required
					/>
					{errors?.["step4SummaryAndSubmit.sendBy"] && (
						<p className="text-sm text-red-600">
							{errors["step4SummaryAndSubmit.sendBy"]}
						</p>
					)}
				</Field.Root>

				{/* Submit Button */}
				<div className="flex justify-end pt-4">
					<button
						type="submit"
						disabled={isSubmitting}
						className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
					>
						{isSubmitting ? "Submitting..." : "Submit Application"}
					</button>
				</div>
			</div>
		</StepContainer>
	);
};
