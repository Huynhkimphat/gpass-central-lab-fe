import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui-components/react/checkbox-group";
import clsx from "clsx";
import * as React from "react";

export function CheckboxGroup({
	className,
	...props
}: BaseCheckboxGroup.Props) {
	return (
		<BaseCheckboxGroup
			className={clsx(
				"flex flex-col items-start gap-1 text-gray-900",
				className,
			)}
			{...props}
		/>
	);
}
