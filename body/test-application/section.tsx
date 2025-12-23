import { cn } from "@/lib/utils";

export default function TestApplicationSection({
	title,
	children,
	className,
	colSpan = 12,
	rowSpan = 1,
	layout = "vertical",
}: {
	title: string;
	children: React.ReactNode;
	className?: string;
	colSpan?: number;
	rowSpan?: number;
	layout?: "vertical" | "horizontal";
}) {
	const colSpanClasses: Record<number, string> = {
		1: "col-span-1",
		2: "col-span-2",
		3: "col-span-3",
		4: "col-span-4",
		5: "col-span-5",
		6: "col-span-6",
		7: "col-span-7",
		8: "col-span-8",
		9: "col-span-9",
		10: "col-span-10",
		11: "col-span-11",
		12: "col-span-12",
	};
	const rowSpanClasses: Record<number, string> = {
		1: "row-span-1",
		2: "row-span-2",
		3: "row-span-3",
		4: "row-span-4",
		5: "row-span-5",
		6: "row-span-6",
		7: "row-span-7",
		8: "row-span-8",
		9: "row-span-9",
		10: "row-span-10",
	};

	if (layout === "horizontal") {
		return (
			<div
				className={cn(
					"border-r border-b border-black flex items-stretch",
					colSpanClasses[colSpan] || "col-span-12",
					rowSpanClasses[rowSpan] || "row-span-1",
					className,
				)}
			>
				<div className="bg-gray-100 p-1 flex items-center justify-center font-bold text-[10px] border-r border-black min-w-[200px] text-center">
					{title}
				</div>
				<div className="flex-1 p-1 flex items-center">{children}</div>
			</div>
		);
	}

	return (
		<div
			className={cn(
				"border-r border-b border-black p-1",
				colSpanClasses[colSpan] || "col-span-12",
				rowSpanClasses[rowSpan] || "row-span-1",
				className,
			)}
		>
			{title && (
				<div className="bg-gray-100 -m-1 mb-1 p-0.5 text-center font-bold text-[10px] border-b border-black">
					{title}
				</div>
			)}
			<div className="min-h-[40px]">{children}</div>
		</div>
	);
}
