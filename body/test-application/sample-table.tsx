export default function TestApplicationSampleTable() {
	return (
		<div className="col-span-12 border-r border-b border-black">
			<table className="w-full text-[10px] border-collapse">
				<thead>
					{/* Row 1: Main Headers */}
					<tr className="bg-gray-50 border-b border-black text-center font-bold">
						<th rowSpan={3} className="border-r border-black p-1 w-8">
							ลำดับ <br /> No.
						</th>
						<th rowSpan={3} className="border-r border-black p-1">
							ชื่อตัวอย่าง / รหัสตัวอย่างลูกค้า <br /> Sample & code Names
						</th>
						<th rowSpan={3} className="border-r border-black p-1 w-20">
							ปริมาณต่อ <br /> หน่วยบรรจุ / <br /> Quantity per <br /> Container
						</th>
						<th rowSpan={3} className="border-r border-black p-1 w-20">
							จำนวนหน่วย <br /> บรรจุทั้งหมด / <br /> Total <br /> Container
						</th>
						<th rowSpan={3} className="border-r border-black p-1">
							รายการทดสอบ / Test item
						</th>
						<th rowSpan={3} className="border-r border-black p-1 w-16">
							หน่วย <br /> ทดสอบ / <br /> Unit of <br /> Testing
						</th>
						<th colSpan={4} className="p-1 border-black">
							สำหรับเจ้าหน้าที่ / Staff Only
						</th>
					</tr>
					{/* Row 2: Staff Sub-headers */}
					<tr className="bg-gray-50 border-b border-black text-center text-[8px] font-bold">
						<th rowSpan={2} className="border-l border-r border-black p-1 w-24">
							รหัสตัวอย่าง/ <br /> Sample code
							<div className="mt-0.5 underline">___/______</div>
						</th>
						<th colSpan={2} className="border-r border-black p-1">
							สภาพตัวอย่าง
						</th>
						<th rowSpan={2} className="p-1 w-20 font-bold">
							ราคา (บาท) <br /> Price (Baht)
						</th>
					</tr>
					{/* Row 3: Condition Sub-headers */}
					<tr className="bg-gray-50 border-b border-black text-center text-[7px] font-normal">
						<th className="border-r border-black p-0.5 w-10">
							ปกติ <br /> Normal
						</th>
						<th className="border-r border-black p-0.5 w-10">
							ไม่ปกติ <br /> Defect
						</th>
					</tr>
				</thead>
				<tbody>
					{[...Array(10)].map((_, i) => (
						<tr
							key={`sample-row-${i + 1}`}
							className="border-b border-black h-8"
						>
							<td className="border-r border-black text-center">{i + 1}</td>
							<td className="border-r border-black"></td>
							<td className="border-r border-black"></td>
							<td className="border-r border-black"></td>
							<td className="border-r border-black"></td>
							<td className="border-r border-black"></td>
							<td className="border-r border-black"></td>
							<td className="border-r border-black"></td>
							<td className="border-r border-black"></td>
							<td className=""></td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
