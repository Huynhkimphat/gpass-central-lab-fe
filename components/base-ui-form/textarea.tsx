import { Field } from "@base-ui-components/react/field";
import clsx from "clsx";
import * as React from "react";

export interface TextareaProps
	extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
	className?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
	function Textarea({ className, ...props }, forwardedRef) {
		return (
			<textarea
				ref={forwardedRef}
				className={clsx(
					"w-full rounded-md border border-gray-200 p-3 text-base text-gray-900 focus:outline focus:outline-2 focus:-outline-offset-1 focus:outline-blue-800 resize-y min-h-[100px]",
					className,
				)}
				{...props}
			/>
		);
	},
);
