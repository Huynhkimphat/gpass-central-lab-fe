import { Collapsible } from "@base-ui-components/react/collapsible";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import * as React from "react";

export interface CollapsibleSectionProps {
	title: string;
	children: React.ReactNode;
	defaultOpen?: boolean;
	className?: string;
}

export const CollapsibleSection = ({
	title,
	children,
	defaultOpen = true,
	className,
}: CollapsibleSectionProps) => {
	const [open, setOpen] = React.useState(defaultOpen);

	return (
		<Collapsible.Root
			open={open}
			onOpenChange={setOpen}
			className={clsx("border border-gray-200 rounded-lg", className)}
		>
			<Collapsible.Trigger className="flex w-full items-center justify-between bg-gray-50 px-4 py-3 text-left hover:bg-gray-100 transition-colors rounded-t-lg">
				<h3 className="text-base font-semibold text-gray-900">{title}</h3>
				<ChevronDown
					className={clsx(
						"size-5 text-gray-500 transition-transform duration-200",
						{
							"rotate-180": open,
						},
					)}
					aria-hidden="true"
				/>
			</Collapsible.Trigger>
			<Collapsible.Panel className="overflow-hidden data-[ending-style]:animate-collapsible-up data-[starting-style]:animate-collapsible-down">
				<div className="p-4 space-y-4">{children}</div>
			</Collapsible.Panel>
		</Collapsible.Root>
	);
};
