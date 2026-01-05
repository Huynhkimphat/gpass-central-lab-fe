import { Radio } from "@base-ui/react/radio";
import { cn } from "@/lib/utils";

export function Root({ className, ...props }: Radio.Root.Props) {
	return (
		<Radio.Root
			className={cn(
				"flex size-6 min-w-6 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 data-[checked]:bg-primary data-[unchecked]:bg-white data-[unchecked]:border data-[unchecked]:border-gray-300",
				className,
			)}
			{...props}
		/>
	);
}

export function Indicator({ className, ...props }: Radio.Indicator.Props) {
	return (
		<Radio.Indicator
			className={cn(
				"flex before:size-2.5  before:rounded-full before:bg-gray-50 data-[unchecked]:hidden",
				className,
			)}
			{...props}
		/>
	);
}
