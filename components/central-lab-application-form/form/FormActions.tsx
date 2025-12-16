"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCentralLabFormContext } from "@/components/central-lab-application-form/form/CentralLabForm";

interface FormActionsProps {
	children?: React.ReactNode;
}

/**
 * FormActions - Navigation buttons for Previous/Next/Submit
 * Uses context to determine which buttons to show
 */
export const FormActions = ({ children }: FormActionsProps) => {
	const { isFirstStep, isLastStep, onPrevious, isSubmitting } =
		useCentralLabFormContext();

	if (children) {
		return (
			<div className="flex items-center justify-between pt-6 border-t border-gray-200">
				{children}
			</div>
		);
	}

	return (
		<div className="flex items-center justify-between pt-6 border-t border-gray-200 text-lg">
			<button
				type="button"
				onClick={onPrevious}
				disabled={isFirstStep}
				className="flex items-center justify-center gap-2 px-6 py-3 w-[40%] text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
			>
				<ArrowLeft className="size-5" />
				Previous
			</button>

			{!isLastStep ? (
				<button
					type="submit"
					className="flex items-center justify-center gap-2 px-6 py-3 w-[40%] bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
				>
					Next
					<ArrowRight className="size-5" />
				</button>
			) : (
				<button
					type="submit"
					disabled={isSubmitting}
					className="px-6 py-3 bg-primary justify-center text-primary-foreground w-[40%] rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
				>
					{isSubmitting ? "Submitting..." : "Submit"}
				</button>
			)}
		</div>
	);
};
