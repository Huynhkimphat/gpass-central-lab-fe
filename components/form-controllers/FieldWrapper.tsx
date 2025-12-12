import type React from "react";
import * as Field from "@/components/base-ui-form/field";

interface FieldWrapperProps {
	children: React.ReactNode;
	label?: string;
	required?: boolean;
	error?: string;
	description?: string;
	invalid?: boolean;
	className?: string;
}

/**
 * FieldWrapper - Reusable wrapper for form fields
 * Provides consistent label, error display, and required indicator
 */
export const FieldWrapper = ({
	children,
	label,
	required,
	error,
	description,
	invalid,
	className,
}: FieldWrapperProps) => {
	return (
		<Field.Root invalid={invalid} className={className}>
			{label && (
				<Field.Label className="text-sm font-medium text-gray-900">
					{label} {required && <span className="text-red-500">*</span>}
				</Field.Label>
			)}
			{description && (
				<Field.Description className="text-sm text-gray-600">
					{description}
				</Field.Description>
			)}
			{children}
			{error && (
				<>
					<Field.FieldError className="text-sm text-red-800">
						{error}
					</Field.FieldError>
					{/* TODO: investigate why Field.FieldError doesn't render */}
					{/* Fallback error display in case Field.FieldError doesn't render */}
					<span
						className="text-sm text-red-800 mt-1"
						data-error-fallback="true"
					>
						{error}
					</span>
				</>
			)}
		</Field.Root>
	);
};
