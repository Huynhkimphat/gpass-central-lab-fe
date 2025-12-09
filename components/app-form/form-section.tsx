import type React from "react";

interface FormSectionProps {
	title: string;
	children: React.ReactNode;
}

export function FormSection({ title, children }: FormSectionProps) {
	return (
		<div>
			<h2 className="text-lg font-bold text-primary mb-4 pb-2 border-b-2 border-primary/20">
				{title}
			</h2>
			{children}
		</div>
	);
}
