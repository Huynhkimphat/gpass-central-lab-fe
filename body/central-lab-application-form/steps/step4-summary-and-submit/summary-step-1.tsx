import { Edit2 } from "lucide-react";
import type { Step1LabTestInformationData } from "@/body/central-lab-application-form/steps/step1-lab-test-information/schema";

interface SummaryStep1Props {
	handleEdit: (step: number) => void;
	step1LabTestInformation: Step1LabTestInformationData;
}
export const SummaryStep1 = ({
	handleEdit,
	step1LabTestInformation,
}: SummaryStep1Props) => {
	return (
		<div className="border border-gray-200 rounded-lg p-4">
			<div className="flex items-center justify-between mb-3">
				<h3 className="text-xl font-semibold text-gray-900">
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
			<div className="space-y-2 text-base">
				{step1LabTestInformation && (
					<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
						<div>
							<span className="font-medium">Central Lab: </span>
							{step1LabTestInformation.centralLabBranch}
						</div>
						<div>
							<span className="font-medium">Company (TH): </span>
							{step1LabTestInformation.companyNameTh}
						</div>
						<div>
							<span className="font-medium">Company (EN): </span>
							{step1LabTestInformation.companyNameEn}
						</div>
						<div>
							<span className="font-medium">Contact: </span>
							{step1LabTestInformation.contactPersonName}
						</div>
					</div>
				)}
			</div>
		</div>
	);
};
