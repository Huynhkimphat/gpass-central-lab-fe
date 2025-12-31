import { Square, SquareCheckBig } from "lucide-react";
import { cn } from "@/lib/utils";

interface DisplayCheckboxFieldProps {
	isSelected: boolean;
	label?: React.ReactNode;
	className?: string;
}

export default function DisplayCheckboxField({
	label,
	isSelected,
	className,
}: DisplayCheckboxFieldProps) {
	return (
		<div className={cn("flex items-center gap-2", className)}>
			{isSelected ? (
				<SquareCheckBig strokeWidth={3} className="w-5 h-5 shrink-0" />
			) : (
				<Square className="w-5 h-5 shrink-0" />
			)}
			{label && <span className="leading-tight">{label}</span>}
		</div>
	);
}
