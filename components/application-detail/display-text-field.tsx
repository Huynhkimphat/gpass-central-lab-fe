import { cn } from "@/lib/utils";

interface DisplayTextFieldProps {
	label: string;
	value?: string | number | null;
	className?: string;
	labelClassName?: string;
	valueClassName?: string;
}

export default function DisplayTextField({
	label,
	value,
	className,
	labelClassName,
	valueClassName,
}: DisplayTextFieldProps) {
	return (
		<div className={cn("flex items-baseline gap-1", className)}>
			<span className={cn("whitespace-nowrap", labelClassName)}>{label} :</span>
			<div
				className={cn(
					"flex-1 border-b border-black border-dotted min-h-[1.25rem] px-1",
					valueClassName,
				)}
			>
				{value || ""}
			</div>
		</div>
	);
}
