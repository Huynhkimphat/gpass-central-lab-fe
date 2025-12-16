import { Edit2 } from "lucide-react";
import type { Step3OptionData } from "@/body/central-lab-application-form/steps/step3-option/schema";

interface SummaryStep3Props {
	handleEdit: (step: number) => void;
	step3Option: Step3OptionData;
}

export const SummaryStep3 = ({
	handleEdit,
	step3Option,
}: SummaryStep3Props) => {
	return (
		<div className="border border-gray-200 rounded-lg p-4">
			<div className="flex items-center justify-between mb-3">
				<h3 className="text-xl font-semibold text-gray-900">Option</h3>
				<button
					type="button"
					onClick={() => handleEdit(3)}
					className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
				>
					<Edit2 className="size-4" />
					Edit
				</button>
			</div>
			<div className="space-y-2 text-base">
				{step3Option && (
					<>
						<div>
							<span className="font-medium">Test Method: </span>
							{step3Option.testMethod}
						</div>
						<div>
							<span className="font-medium">Payment: </span>
							{step3Option.payment}
						</div>
						{step3Option.remark && (
							<div>
								<span className="font-medium">Remark: </span>
								{step3Option.remark}
							</div>
						)}
					</>
				)}
			</div>
		</div>
	);
};
