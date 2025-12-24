import { cn } from "@/lib/utils";

export default function TestApplicationSampleTable() {
	const headerClass =
		"bg-gray-50 border-b border-r border-black flex items-center justify-center p-1 text-center font-bold";
	const subHeaderStaffClass =
		"bg-gray-50 border-b border-r border-black flex flex-col items-center justify-center p-1 text-center font-bold text-[8px]";
	const conditionHeaderClass =
		"bg-gray-50 border-b border-r border-black flex items-center justify-center p-0.5 text-center font-normal text-[7px]";
	const cellClass =
		"border-b border-r border-black h-8 flex items-center justify-center";
	const lastCellInRowClass =
		"border-b border-black h-8 flex items-center justify-center";

	return (
		<div className="col-span-12 border-r border-b border-black">
			<div
				className="grid text-[10px]"
				style={{
					// gridTemplateColumns:
					// 	"32px 1fr 80px 80px 1fr 64px 96px 40px 40px 80px",
					gridTemplateColumns:
						"0.5fr 1.5fr 0.5fr 0.5fr 2.5fr 0.5fr 1fr 0.5fr 0.5fr 1fr",
				}}
			>
				{/* Row 1: Main Headers */}
				<div className={cn(headerClass, "row-span-3")}>
					ลำดับ <br /> No.
				</div>
				<div className={cn(headerClass, "row-span-3")}>
					ชื่อตัวอย่าง / รหัสตัวอย่างลูกค้า <br /> Sample & code Names
				</div>
				<div className={cn(headerClass, "row-span-3")}>
					ปริมาณต่อ <br /> หน่วยบรรจุ / <br /> Quantity per <br /> Container
				</div>
				<div className={cn(headerClass, "row-span-3")}>
					จำนวนหน่วย <br /> บรรจุทั้งหมด / <br /> Total <br /> Container
				</div>
				<div className={cn(headerClass, "row-span-3")}>
					รายการทดสอบ / Test item
				</div>
				<div className={cn(headerClass, "row-span-3")}>
					หน่วย <br /> ทดสอบ / <br /> Unit of <br /> Testing
				</div>
				<div className="bg-gray-50 border-b border-black flex items-center justify-center p-1 text-center font-bold col-span-4">
					สำหรับเจ้าหน้าที่ / Staff Only
				</div>

				{/* Row 2: Staff Sub-headers */}
				<div
					className={cn(
						subHeaderStaffClass,
						"row-span-2 col-start-7 row-start-2",
					)}
				>
					รหัสตัวอย่าง/ <br /> Sample code
					<div className="mt-0.5 underline">___/______</div>
				</div>
				<div className="bg-gray-50 border-b border-r border-black flex items-center justify-center p-1 text-center font-bold text-[8px] col-span-2 col-start-8 row-start-2">
					สภาพตัวอย่าง
				</div>
				<div className="bg-gray-50 border-b border-black flex items-center justify-center p-1 text-center font-bold row-span-2 col-start-10 row-start-2 text-[8px]">
					ราคา (บาท) <br /> Price (Baht)
				</div>

				{/* Row 3: Condition Sub-headers */}
				<div className={cn(conditionHeaderClass, "col-start-8 row-start-3")}>
					ปกติ <br /> Normal
				</div>
				<div className={cn(conditionHeaderClass, "col-start-9 row-start-3")}>
					ไม่ปกติ <br /> Defect
				</div>

				{/* Body Rows */}
				{[...Array(10)].map((_, i) => (
					<div key={`sample-row-${i + 1}`} className="contents">
						<div className={cellClass}>{i + 1}</div>
						<div className={cellClass} />
						<div className={cellClass} />
						<div className={cellClass} />
						<div className={cellClass} />
						<div className={cellClass} />
						<div className={cellClass} />
						<div className={cellClass} />
						<div className={cellClass} />
						<div className={lastCellInRowClass} />
					</div>
				))}
			</div>
		</div>
	);
}
