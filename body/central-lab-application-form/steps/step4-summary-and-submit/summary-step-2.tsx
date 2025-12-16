import { Edit2 } from "lucide-react";
import type { Step2SampleData } from "@/body/central-lab-application-form/steps/step2-sample/schema";

interface SummaryStep2Props {
	handleEdit: (step: number) => void;
	step2Sample: Step2SampleData;
}

export const SummaryStep2 = ({
	handleEdit,
	step2Sample,
}: SummaryStep2Props) => {
	return (
		<div className="border border-gray-200 rounded-lg p-4">
			<div className="flex items-center justify-between mb-3">
				<h3 className="text-xl font-semibold text-gray-900">Sample</h3>
				<button
					type="button"
					onClick={() => handleEdit(2)}
					className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
				>
					<Edit2 className="size-4" />
					Edit
				</button>
			</div>
			<div className="space-y-2 text-base">
				{step2Sample && (
					<>
						<div>
							<span className="font-medium">Objective: </span>
							{step2Sample.objectives}
						</div>
						<div>
							<span className="font-medium">Samples: </span>
							{step2Sample.sampleList?.length || 0} sample(s)
						</div>
					</>
				)}
			</div>
		</div>
	);
};
