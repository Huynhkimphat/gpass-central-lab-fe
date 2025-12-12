"use client";

import { ChevronDown } from "lucide-react";
import * as React from "react";
import * as Field from "@/components/base-ui-form/field";
import { FieldError } from "@/components/base-ui-form/field";
import * as NumberField from "@/components/base-ui-form/number-field";
import * as Select from "@/components/base-ui-form/select";

interface SampleListItemProps {
	index: number;
	onRemove: () => void;
	errors?: Record<string, string>;
}

const INPUT_STYLES =
	"h-10 w-full rounded-md border border-gray-200 pl-3.5 text-base text-gray-900 focus:outline focus:outline-2 focus:-outline-offset-1 focus:outline-blue-800";

export const SampleListItem = ({
	index,
	onRemove,
	errors,
}: SampleListItemProps) => {
	return (
		<div className="border border-gray-200 rounded-lg p-4 bg-white">
			<div className="flex items-center justify-between mb-4">
				<h4 className="text-base font-semibold text-gray-900">
					ตัวอย่างที่ {index + 1}
				</h4>
				<button
					type="button"
					onClick={onRemove}
					className="text-sm text-red-600 hover:text-red-700 font-medium"
				>
					ลบ / Remove
				</button>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				{/* Sample Name */}
				<Field.Root
					name={`sampleList.${index}.sampleName`}
					invalid={!!errors?.[`sampleList.${index}.sampleName`]}
				>
					<Field.Label>
						ชื่อตัวอย่าง / Sample Name <span className="text-red-500">*</span>
					</Field.Label>
					<Field.Control
						name={`sampleList.${index}.sampleName`}
						placeholder="Enter sample name"
						className={INPUT_STYLES}
						required
					/>
					<FieldError>{errors?.[`sampleList.${index}.sampleName`]}</FieldError>
				</Field.Root>

				{/* Customer Code */}
				<Field.Root
					name={`sampleList.${index}.customerCode`}
					invalid={!!errors?.[`sampleList.${index}.customerCode`]}
				>
					<Field.Label>
						รหัสลูกค้า / Customer Code <span className="text-red-500">*</span>
					</Field.Label>
					<Field.Control
						name={`sampleList.${index}.customerCode`}
						placeholder="Enter customer code"
						className={INPUT_STYLES}
						required
					/>
					<FieldError>
						{errors?.[`sampleList.${index}.customerCode`]}
					</FieldError>
				</Field.Root>

				{/* Quantity per Container */}
				<Field.Root
					name={`sampleList.${index}.quantityPerContainer`}
					invalid={!!errors?.[`sampleList.${index}.quantityPerContainer`]}
				>
					<Field.Label>
						ปริมาณ/หน่วย / Qty/Container <span className="text-red-500">*</span>
					</Field.Label>
					<NumberField.Root
						name={`sampleList.${index}.quantityPerContainer`}
						min={1}
						defaultValue={1}
						required
					>
						<NumberField.Group>
							<NumberField.Decrement>-</NumberField.Decrement>
							<NumberField.Input />
							<NumberField.Increment>+</NumberField.Increment>
						</NumberField.Group>
					</NumberField.Root>
					<FieldError>
						{errors?.[`sampleList.${index}.quantityPerContainer`]}
					</FieldError>
				</Field.Root>

				{/* Container Unit */}
				<Field.Root
					name={`sampleList.${index}.containerUnit`}
					invalid={!!errors?.[`sampleList.${index}.containerUnit`]}
				>
					<Field.Label>
						หน่วยบรรจุ / Container Unit <span className="text-red-500">*</span>
					</Field.Label>
					<Field.Control
						name={`sampleList.${index}.containerUnit`}
						placeholder="Enter container unit"
						className={INPUT_STYLES}
						required
					/>
					<FieldError>
						{errors?.[`sampleList.${index}.containerUnit`]}
					</FieldError>
				</Field.Root>

				{/* Total Container */}
				<Field.Root
					name={`sampleList.${index}.totalContainer`}
					invalid={!!errors?.[`sampleList.${index}.totalContainer`]}
				>
					<Field.Label>
						จำนวนทั้งหมด / Total <span className="text-red-500">*</span>
					</Field.Label>
					<NumberField.Root
						name={`sampleList.${index}.totalContainer`}
						min={1}
						defaultValue={1}
						required
					>
						<NumberField.Group>
							<NumberField.Decrement>-</NumberField.Decrement>
							<NumberField.Input />
							<NumberField.Increment>+</NumberField.Increment>
						</NumberField.Group>
					</NumberField.Root>
					<FieldError>
						{errors?.[`sampleList.${index}.totalContainer`]}
					</FieldError>
				</Field.Root>

				{/* Sample Condition */}
				<Field.Root
					name={`sampleList.${index}.sampleCondition`}
					invalid={!!errors?.[`sampleList.${index}.sampleCondition`]}
				>
					<Field.Label>
						สภาพ / Condition <span className="text-red-500">*</span>
					</Field.Label>
					<Select.Root name={`sampleList.${index}.sampleCondition`} required>
						<Select.Trigger className="w-full">
							<Select.Value>Select condition</Select.Value>
							<Select.Icon>
								<ChevronDown className="size-4" />
							</Select.Icon>
						</Select.Trigger>
						<Select.Portal>
							<Select.Positioner>
								<Select.Popup>
									<Select.List>
										<Select.Item value="normal">
											<Select.ItemIndicator>✓</Select.ItemIndicator>
											<Select.ItemText>ปกติ / Normal</Select.ItemText>
										</Select.Item>
										<Select.Item value="special">
											<Select.ItemIndicator>✓</Select.ItemIndicator>
											<Select.ItemText>พิเศษ / Special</Select.ItemText>
										</Select.Item>
									</Select.List>
								</Select.Popup>
							</Select.Positioner>
						</Select.Portal>
					</Select.Root>
					<FieldError>
						{errors?.[`sampleList.${index}.sampleCondition`]}
					</FieldError>
				</Field.Root>
			</div>

			{/* Test Items - Full width */}
			<div className="mt-4">
				<Field.Root
					name={`sampleList.${index}.testItem`}
					invalid={!!errors?.[`sampleList.${index}.testItem`]}
				>
					<Field.Label>
						รายการทดสอบ / Test Items <span className="text-red-500">*</span>
					</Field.Label>
					<Field.Control
						name={`sampleList.${index}.testItem`}
						placeholder="Enter test items"
						className={INPUT_STYLES}
						required
					/>
					<FieldError>{errors?.[`sampleList.${index}.testItem`]}</FieldError>
				</Field.Root>
			</div>
		</div>
	);
};
