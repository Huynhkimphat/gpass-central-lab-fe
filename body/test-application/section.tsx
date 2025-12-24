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
	if (layout === "horizontal") {
		return (
			<div
				className={cn(
					"border-r border-b border-black flex items-stretch",
					colSpan ? `col-span-${colSpan}` : "col-span-12",
					rowSpan ? `row-span-${rowSpan}` : "row-span-1",
					className,
				)}
			>
				<div className="p-1 flex  justify-center font-bold text-[10px]  text-center">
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
				colSpan ? `col-span-${colSpan}` : "col-span-12",
				rowSpan ? `row-span-${rowSpan}` : "row-span-1",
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
