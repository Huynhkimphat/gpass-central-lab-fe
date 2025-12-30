import { Square, SquareCheckBig } from "lucide-react";

export default function SelectedStatus({
	isSelected,
}: {
	isSelected: boolean;
}) {
	return (
		<div className="flex items-center gap-2">
			{isSelected ? (
				<SquareCheckBig className="w-4 h-4 shrink-0" />
			) : (
				<Square className="w-4 h-4 shrink-0" />
			)}
		</div>
	);
}
