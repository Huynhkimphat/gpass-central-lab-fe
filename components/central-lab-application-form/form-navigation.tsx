"use client";

import * as React from "react";
import { ProgressBar } from "@/components/base-ui-form/progress-bar";
import { Stepper } from "@/components/base-ui-form/stepper";

interface FormNavigationProps {
	currentStep: number;
	totalSteps: number;
	onStepClick?: (step: number) => void;
}

const steps = [
	{ id: 1, label: "Lab Test Info" },
	{ id: 2, label: "Sample" },
	{ id: 3, label: "Option" },
	{ id: 4, label: "Summary" },
];

export const FormNavigation = ({
	currentStep,
	totalSteps,
	onStepClick,
}: FormNavigationProps) => {
	return (
		<>
			{/* Desktop/Tablet Stepper - hidden on mobile */}
			<div className="hidden md:block mb-8">
				<Stepper
					steps={steps}
					currentStep={currentStep}
					onStepClick={onStepClick}
				/>
			</div>

			{/* Mobile Progress Bar - hidden on desktop/tablet */}
			<div className="block md:hidden mb-6">
				<ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
			</div>
		</>
	);
};
