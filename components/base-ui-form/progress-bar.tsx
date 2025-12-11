import clsx from "clsx";
import * as React from "react";

export interface ProgressBarProps {
	currentStep: number;
	totalSteps: number;
	className?: string;
}

export const ProgressBar = ({
	currentStep,
	totalSteps,
	className,
}: ProgressBarProps) => {
	const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

	return (
		<div className={clsx("w-full", className)}>
			<div className="flex items-center justify-between mb-2">
				<span className="text-sm font-medium text-gray-700">
					Step {currentStep} of {totalSteps}
				</span>
				<span className="text-sm font-medium text-primary">
					{Math.round(percentage)}%
				</span>
			</div>
			<div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
				<div
					className="h-full bg-primary transition-all duration-300 ease-in-out rounded-full"
					style={{ width: `${percentage}%` }}
					role="progressbar"
					aria-valuenow={percentage}
					aria-valuemin={0}
					aria-valuemax={100}
					aria-label={`Step ${currentStep} of ${totalSteps}`}
				/>
			</div>
		</div>
	);
};
