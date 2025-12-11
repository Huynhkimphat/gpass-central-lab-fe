import { RadioGroup as BaseRadioGroup } from "@base-ui-components/react/radio-group";
import clsx from "clsx";

export function RadioGroup({ className, ...props }: BaseRadioGroup.Props) {
	return (
		<BaseRadioGroup
			className={clsx(
				"w-full flex flex-col items-start gap-2 text-gray-900",
				className,
			)}
			{...props}
		/>
	);
}
