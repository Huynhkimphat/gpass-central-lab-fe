"use client";

import { useFormContext } from "react-hook-form";
import type { CentralLabApplicationData } from "@/body/central-lab-application-form/schema";
import * as Field from "@/components/base-ui-form/field";
import * as Radio from "@/components/base-ui-form/radio";
import {
	InputController,
	NumberFieldController,
	RadioGroupController,
} from "@/components/form-controllers";

const sampleConditionOptions = [
	{ value: "normal", label: "Normal" },
	{ value: "special", label: "Special" },
];

interface SampleListItemProps {
	index: number;
	onRemove: () => void;
}

export const SampleListItem = ({ index, onRemove }: SampleListItemProps) => {
	const { control } = useFormContext<CentralLabApplicationData>();

	return (
		<div className="border border-gray-200 rounded-lg p-4 bg-white">
			<div className="flex items-center justify-between mb-4">
				<h4 className="text-base font-semibold text-gray-900">
					ตัวอย่างที่ {index + 1}
				</h4>
				{index > 0 && (
					<button
						type="button"
						onClick={onRemove}
						className="text-sm text-red-600 hover:text-red-700 font-medium"
					>
						ลบ / Remove
					</button>
				)}
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				{/* Sample Name */}
				<InputController
					name={`step2Sample.sampleList.${index}.sampleName` as any}
					control={control}
					label="ชื่อตัวอย่าง / Sample Name"
					required
					placeholder="Enter sample name"
				/>

				{/* Customer Code */}
				<InputController
					name={`step2Sample.sampleList.${index}.customerCode` as any}
					control={control}
					label="รหัสลูกค้า / Customer Code"
					required
					placeholder="Enter customer code"
				/>

				{/* Quantity per Container */}
				<NumberFieldController
					name={`step2Sample.sampleList.${index}.quantityPerContainer` as any}
					control={control}
					label="ปริมาณ/หน่วย / Qty/Container"
					required
					min={1}
				/>

				{/* Container Unit */}
				<InputController
					name={`step2Sample.sampleList.${index}.containerUnit` as any}
					control={control}
					label="หน่วยบรรจุ / Container Unit"
					required
					placeholder="Enter container unit"
				/>

				{/* Total Container */}
				<NumberFieldController
					name={`step2Sample.sampleList.${index}.totalContainer` as any}
					control={control}
					label="จำนวนทั้งหมด / Total"
					required
					min={1}
				/>

				{/* Sample Condition */}
				<RadioGroupController
					name={`step2Sample.sampleList.${index}.sampleCondition` as any}
					control={control}
					label="สภาพ / Condition"
					required
					className="sm:flex-row sm:gap-4"
				>
					{sampleConditionOptions.map((option) => (
						<Field.Item key={option.value}>
							<Field.Label className="flex items-center gap-2 text-sm font-normal text-gray-900 cursor-pointer">
								<Radio.Root value={option.value}>
									<Radio.Indicator />
								</Radio.Root>
								{option.label}
							</Field.Label>
						</Field.Item>
					))}
				</RadioGroupController>
			</div>

			{/* Test Items - Full width */}
			<div className="mt-4">
				<InputController
					name={`step2Sample.sampleList.${index}.testItem` as any}
					control={control}
					label="รายการทดสอบ / Test Items"
					required
					placeholder="Enter test items"
				/>
			</div>
		</div>
	);
};
