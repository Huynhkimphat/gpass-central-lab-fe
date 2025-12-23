"use client";
import TestApplication from "@/body/test-application";

export default function ApplicationPage({
	params: _params,
}: {
	params: { id: string };
}) {
	// _params.id is available if needed for fetching data later
	return (
		<main className="min-h-screen bg-gray-100 py-8 px-4">
			<TestApplication>
				<TestApplication.Header />
				<TestApplication.Title />
				<TestApplication.Branches />

				<TestApplication.InfoGrid>
					{/* Row 1-6: Report Info & Delivery */}
					<TestApplication.Section
						title="ชื่อบริษัทและที่อยู่ที่ระบุในใบรายงานผล / Company name and address for Test report"
						colSpan={10}
						rowSpan={6}
					>
						<div className="grid grid-cols-[auto,1fr] gap-x-2 gap-y-1 text-[10px]">
							<span>ต้องการในรายงานผลเป็น :</span>
							<div className="flex gap-4">
								<span className="flex items-center gap-1">
									<div className="w-3 h-3 border border-black" /> ไทย / Thai
								</span>
								<span className="flex items-center gap-1">
									<div className="w-3 h-3 border border-black" /> อังกฤษ /
									English
								</span>
							</div>
							<span>ชื่อ-ที่อยู่ (ภาษาไทย/Thai) :</span>
							<div className="border-b border-black border-dotted h-4 w-full" />
							<div />
							<div className="border-b border-black border-dotted h-4 w-full" />
							<span>ชื่อ-ที่อยู่ (อังกฤษ/English) :</span>
							<div className="border-b border-black border-dotted h-4 w-full" />
							<div />
							<div className="border-b border-black border-dotted h-4 w-full" />
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="ผลฉบับจริง / Original TR Transfer"
						colSpan={2}
						rowSpan={6}
					>
						<div className="space-y-1 text-[9px]">
							<div className="flex items-center gap-2">
								<div className="w-3 h-3 border border-black" />
								<span>มารับด้วยตัวเอง / By hand</span>
							</div>
							<p className="font-bold underline">ส่งทางไปรษณีย์ / By post</p>
							<div className="flex items-center gap-2 ml-2">
								<div className="w-3 h-3 border border-black" />
								<span>ตามที่อยู่ในรายงานผล</span>
							</div>
							<div className="flex items-center gap-2 ml-2">
								<div className="w-3 h-3 border border-black" />
								<span>ตามที่อยู่ในใบกำกับภาษี</span>
							</div>
							<div className="flex items-center gap-2 ml-2">
								<div className="w-3 h-3 border border-black" />
								<span>ตามที่อยู่อื่นๆ (ระบุหมายเหตุ)</span>
							</div>
						</div>
					</TestApplication.Section>

					{/* Row 7-10: Invoice & Notifications & Price Quote */}
					<TestApplication.Section
						title="ชื่อบริษัทและที่อยู่ที่ระบุในใบกำกับภาษี / Company name and address for Tax invoice"
						colSpan={10}
						rowSpan={3}
					>
						<div className="grid grid-cols-[auto,1fr,auto,1fr] gap-x-2 gap-y-1 text-[10px]">
							<span>เลขประจำตัวผู้เสียภาษี :</span>
							<div className="border-b border-black border-dotted" />
							<span>สาขาที่ :</span>
							<div className="border-b border-black border-dotted" />
						</div>
						<div className="border-b border-black border-dotted h-4 mt-2" />
						<div className="border-b border-black border-dotted h-4 mt-2" />
					</TestApplication.Section>

					<TestApplication.Section
						title="การแจ้งผลทดสอบ / TR Inform"
						colSpan={2}
						rowSpan={2}
					>
						<div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] mt-1">
							<div className="flex items-center gap-1">
								<div className="w-3 h-3 border border-black" /> E-mail
							</div>
							<div className="flex items-center gap-1">
								<div className="w-3 h-3 border border-black" /> Fax
							</div>
							<div className="flex items-center gap-1 col-span-2">
								<div className="w-3 h-3 border border-black" /> LINE
							</div>
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="อ้างอิงราคาจาก / Price Quote"
						colSpan={2}
						rowSpan={2}
					>
						<div className="flex items-baseline gap-1 text-[10px]">
							<span>Quotation no.:</span>
							<span className="flex-1 border-b border-black border-dotted"></span>
						</div>
					</TestApplication.Section>

					{/* Row 11-20: Contact Person, Objective, Sale, More Info */}
					<TestApplication.Section
						title="ผู้ติดต่อ / Contact person :"
						colSpan={2}
						rowSpan={10}
					>
						<div className="space-y-1 text-[9px]">
							{[
								"ชื่อ-สกุล / Name :",
								"ตำแหน่ง / Position :",
								"โทรศัพท์ / Tel :",
								"โทรสาร / Fax :",
								"มือถือ / Mobile :",
								"ไลน์ / LINE ID :",
								"อีเมล์ / E-mail :",
								"", // Extra line
								"",
								"",
							].map((label, idx) => (
								<div key={label || idx} className="flex items-baseline gap-1">
									<span className="whitespace-nowrap">{label}</span>
									<span className="flex-1 border-b border-black border-dotted h-3"></span>
								</div>
							))}
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="วัตถุประสงค์ / Objective :"
						colSpan={8}
						rowSpan={4}
					>
						<div className="grid grid-cols-2 gap-1 text-[8px]">
							{[
								"เพื่อยื่น ขอ อย. / Thai FDA submit",
								"เพื่อทราบผล / General information",
								"ขอใบรับรองสุขอนามัย / Health Certificate",
								"งานวิจัย / Reserch",
								"จำหน่ายในประเทศ / Domestic Consume",
								"อื่นๆ / Other :",
								"ส่งออก / Export to Country :",
							].map((label) => (
								<div key={label} className="flex items-center gap-1">
									<div className="w-2.5 h-2.5 border border-black shrink-0" />
									<span>{label}</span>
								</div>
							))}
						</div>
						<div className="border-b border-black border-dotted h-3 mt-1" />
					</TestApplication.Section>

					<TestApplication.Section
						title="เจ้าหน้าที่งานขายที่ติดต่อ / Contact Person (Sale)"
						colSpan={2}
						// rowSpan={4} // TODO: review here
						rowSpan={3}
					>
						<div className="flex items-baseline gap-1 text-[10px]">
							<span>Name:</span>
							<span className="flex-1 border-b border-black border-dotted"></span>
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="ข้อมูลเพิ่มเติม / More information :"
						colSpan={10}
						rowSpan={6}
					>
						<div className="space-y-1 text-[9px]">
							<div className="flex items-center gap-1">
								<div className="w-3 h-3 border border-black shrink-0" />
								<span>
									กรณีต้องการระบุค่ามาตรฐาน (โปรดระบุ) / Show Standard Limitation
									(please specify)
								</span>
							</div>
							<div className="border-b border-black border-dotted h-3 ml-4" />
							<div className="flex items-center gap-1">
								<div className="w-3 h-3 border border-black shrink-0" />
								<span>
									กรณีต้องการค่ามาตรฐานเพื่อตัดสินผลทดสอบ (คิดค่าธรรมเนียม) / Show
									Standard Values and Statement of Conformity (Charge)
								</span>
							</div>
							<div className="flex items-center gap-1">
								<div className="w-3 h-3 border border-black shrink-0" />
								<span>
									ค่าความไม่แน่นอนของผลทดสอบ (คิดค่าธรรมเนียม) / The measurement
									uncertainty (Charge)
								</span>
							</div>
						</div>
					</TestApplication.Section>

					{/* Row 21-24: Logistics Details */}
					<TestApplication.Section
						title="การชำระเงิน / Payment :"
						colSpan={2}
						rowSpan={4}
					>
						<div className="grid grid-cols-1 gap-x-1 gap-y-0.5 text-[8px]">
							{[
								"เงินสด / Cash",
								"เครดิต / Credit",
								"เช็ค / Cheque",
								"เงินโอน / Transfer",
								"บัตรเครดิต / Credit Card",
							].map((l) => (
								<div key={l} className="flex items-center gap-0.5">
									<div className="w-2.5 h-2.5 border border-black shrink-0" />
									<span className="leading-none">{l}</span>
								</div>
							))}
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="ตัวอย่าง / ภาชนะที่ส่งทดสอบ : Sample / Container after tested"
						colSpan={5}
						rowSpan={4}
					>
						<div className="space-y-0.5 text-[8px]">
							{[
								"ขอรับคืนตัวอย่าง / Sample return (ภายใน 15 วันหลังส่งตัวอย่าง)",
								"ขอรับคืนภาชนะบรรจุ / Container return only",
								"ไม่รับคืน / No return",
							].map((l) => (
								<div key={l} className="flex items-center gap-1">
									<div className="w-2.5 h-2.5 border border-black shrink-0" />
									<span className="leading-none">{l}</span>
								</div>
							))}
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="อุณหภูมิขณะรับตัวอย่าง / Temperature at Sample Received :"
						colSpan={5}
						rowSpan={4}
					>
						<div className="space-y-0.5 text-[8px]">
							{[
								"อุณหภูมิห้อง / Room temperature",
								"แช่เย็น / Chilled",
								"แช่แข็ง / Frozen",
							].map((l) => (
								<div key={l} className="flex items-center gap-1">
									<div className="w-2.5 h-2.5 border border-black shrink-0" />
									<span className="leading-none">{l}</span>
								</div>
							))}
						</div>
					</TestApplication.Section>

					{/* Row 25-26: Sample Delivery Means */}
					<TestApplication.Section
						title="วิธีการจัดส่งตัวอย่าง / Sample Delivery Means :"
						colSpan={12}
						rowSpan={2}
						layout="horizontal"
					>
						<div className="grid grid-cols-[1fr,1fr,auto] gap-x-8 gap-y-1 text-[9px] w-full items-start">
							<div className="space-y-1">
								<div className="flex items-center gap-2">
									<div className="w-3.5 h-3.5 border border-black shrink-0 bg-[#f0f4ff]" />
									<span>เจ้าหน้าที่ CLT ไปรับ / Pickup by CLT Staff</span>
								</div>
								<div className="flex items-center gap-2">
									<div className="w-3.5 h-3.5 border border-black shrink-0 bg-[#f0f4ff]" />
									<span>เจ้าหน้าที่ CLT ไปสุ่ม / By CLT Staff Sampling</span>
								</div>
							</div>
							<div className="space-y-1">
								<div className="flex items-center gap-2">
									<div className="w-3.5 h-3.5 border border-black shrink-0 bg-[#f0f4ff]" />
									<span>ส่งด้วยตนเอง / By hand</span>
								</div>
								<div className="flex items-center gap-2">
									<div className="w-3.5 h-3.5 border border-black shrink-0 bg-[#f0f4ff]" />
									<span>ส่งทางบริการขนส่งสินค้า / By Logistic</span>
								</div>
							</div>
							<div className="flex items-center gap-2 h-full">
								<div className="w-3.5 h-3.5 border border-black shrink-0 bg-[#f0f4ff]" />
								<span className="whitespace-nowrap">อื่นๆ / Other :</span>
								<div className="border-b border-black w-32 h-4 flex-1" />
							</div>
						</div>
					</TestApplication.Section>

					{/* Row 6: Sample Table */}
					<TestApplication.SampleTable />

					{/* Row 7: Method & Remark & Totals */}
					<TestApplication.Section
						title="วิธีการทดสอบ / Test method :"
						colSpan={10}
						layout="horizontal"
					>
						<div className="flex gap-4 text-[10px] w-full items-center">
							<div className="flex items-center gap-1">
								<div className="w-3 h-3 border border-black" />
								<span>วิธีของห้องปฏิบัติการ / Laboratory method</span>
							</div>
							<div className="flex items-center gap-1 flex-1">
								<div className="w-3 h-3 border border-black shrink-0" />
								<span className="whitespace-nowrap">
									วิธีของลูกค้า / Customer method (โปรดระบุ)
								</span>
								<div className="border-b border-black border-dotted flex-1 h-4" />
							</div>
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title=""
						colSpan={2}
						rowSpan={3}
						className="p-0"
					>
						<div className="grid grid-cols-[1fr,auto] divide-x divide-black h-full text-[10px]">
							<div className="flex flex-col">
								<div className="border-b border-black p-1 flex justify-between h-[21px] items-center">
									<span>ราคา / Price</span>
								</div>
								<div className="border-b border-black p-1 flex justify-between h-[21px] items-center">
									<span>Vat 7%</span>
								</div>
								<div className="p-1 flex justify-between font-bold h-[21px] items-center">
									<span>รวม / Total</span>
								</div>
							</div>
							<div className="w-24">
								{/* <div className="border-b border-black h-[21px]"></div> */}
								{/* <div className="border-b border-black h-[21px]"></div> */}
								{/* <div className="h-[21px]"></div> */}
							</div>
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="หมายเหตุ/Remark :"
						colSpan={10}
						rowSpan={2}
						layout="horizontal"
					>
						<div className="flex-1 flex flex-col h-full justify-between">
							<div className="border-b border-black border-dotted h-[21px] w-full" />
							<div className="border-b border-black border-dotted h-[21px] w-full" />
						</div>
					</TestApplication.Section>

					{/* Row 8: Footer */}
					<TestApplication.Footer />
				</TestApplication.InfoGrid>
			</TestApplication>
		</main>
	);
}
