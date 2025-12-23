export default function TestApplicationFooter() {
	return (
		<div className="col-span-12 border-r border-b border-black bg-white">
			{/* Top Banner */}
			<div className="text-center font-bold text-[11px] py-1 border-b border-black bg-white">
				หากสงสัยเกี่ยวกับผลการทดสอบ กรุณาติดต่อกลับภายใน 7 วัน หลังจากได้รับใบรายงานผลทดสอบ
			</div>

			<div className="flex text-[10px] divide-x divide-black min-h-[140px]">
				{/* Column 1: Sent by - 30% width */}
				<div className="w-[30%] px-2 py-2 flex flex-col justify-between">
					<div className="space-y-1">
						<div className="flex items-center gap-1">
							<span className="whitespace-nowrap">ผู้ส่งตัวอย่าง / Sent by :</span>
							<div className="flex-1 flex items-center">
								( <div className="flex-1 border-b border-black h-4" /> )
							</div>
						</div>
						<div className="text-center italic text-[9px]">
							(ชื่อ-นามสกุล ตัวบรรจง)
						</div>
					</div>
					<div className="space-y-1">
						<div className="flex items-center gap-1">
							<span className="whitespace-nowrap">วันที่ / Date :</span>
							<div className="flex items-center gap-1">
								<div className="border-b border-black w-10 h-4" /> /
								<div className="border-b border-black w-10 h-4" /> /
								<div className="border-b border-black w-10 h-4" />
							</div>
						</div>
						<div className="flex items-center gap-1">
							<span className="whitespace-nowrap">โทรศัพท์ / Tel :</span>
							<div className="flex-1 border-b border-black h-4" />
						</div>
					</div>
				</div>

				{/* Column 2: Staff only - 25% width */}
				<div className="w-[25%] px-2 py-2 flex flex-col">
					<div className="text-center font-bold text-[11px] mb-1 underline">
						Staff only
					</div>
					<div className="space-y-2 flex-1 flex flex-col">
						<div className="flex items-center gap-1">
							<span className="whitespace-nowrap">
								ผู้รับตัวอย่าง / Received by : (
							</span>
							<div className="flex-1 border-b border-black h-4" />
							<span>)</span>
						</div>
						<div className="mt-auto">
							<div className="flex items-center gap-1">
								<span className="whitespace-nowrap">วันที่ / Date :</span>
								<div className="flex items-center gap-1">
									<div className="border-b border-black w-10 h-4" /> /
									<div className="border-b border-black w-10 h-4" /> /
									<div className="border-b border-black w-10 h-4" />
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Column 3: Review - 45% width */}
				<div className="w-[45%] px-2 py-2 flex flex-col">
					<div className="text-center font-bold underline text-[11px] mb-2">
						ทบทวนคำขอรับบริการ
					</div>
					<div className="grid grid-cols-2 gap-x-2 gap-y-1 mb-2">
						<div className="flex items-start gap-1">
							<div className="w-3.5 h-3.5 border border-black shrink-0 mt-0.5" />
							<span className="text-[8.5px] leading-tight">
								สามารถให้บริการได้ทั้งหมด
							</span>
						</div>
						<div className="flex items-start gap-1">
							<div className="w-3.5 h-3.5 border border-black shrink-0 mt-0.5" />
							<span className="text-[8.5px] leading-tight">
								ไม่สามารถให้บริการได้
							</span>
						</div>
						<div className="flex items-start gap-1">
							<div className="w-3.5 h-3.5 border border-black shrink-0 mt-0.5" />
							<span className="text-[8.5px] leading-tight text-wrap">
								สามารถให้บริการได้บางส่วนและส่งทดสอบภายนอกบางส่วน
							</span>
						</div>
						<div className="flex items-start gap-1">
							<div className="w-3.5 h-3.5 border border-black shrink-0 mt-0.5" />
							<span className="text-[8.5px] leading-tight">ส่งทดสอบภายนอก</span>
						</div>
					</div>
					<div className="space-y-1 mt-auto">
						<div className="flex items-center gap-1">
							<span className="whitespace-nowrap pl-8">ผู้ทบทวน :</span>
							<div className="flex-1 flex items-center">
								( <div className="flex-1 border-b border-black h-4" /> )
							</div>
						</div>
						<div className="flex items-center gap-1">
							<span className="whitespace-nowrap pl-8">วันที่ / Date :</span>
							<div className="flex items-center gap-1">
								<div className="border-b border-black w-10 h-4" /> /
								<div className="border-b border-black w-10 h-4" /> /
								<div className="border-b border-black w-10 h-4" />
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="text-[8px] p-1 border-t border-black">
				FM-QP-22-01-001-R04(01/06/64) P1/1-CLT
			</div>
		</div>
	);
}
