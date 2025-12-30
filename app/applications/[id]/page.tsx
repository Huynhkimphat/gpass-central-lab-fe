import { notFound } from "next/navigation";
import TestApplication from "@/body/test-application";
import { getApplicationById } from "@/body/test-application/action";
import { cn } from "@/lib/utils";

export default async function ApplicationPage({
	params,
}: PageProps<"/applications/[id]">) {
	const paramItems = await params;
	const { id } = paramItems;

	try {
		const data = await getApplicationById(id);
		if (!data) {
			return notFound();
		}
	} catch (error) {
		console.error("Failed to fetch application detail:", error);
		return notFound();
	}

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
						<div
							className={cn(
								"grid grid-cols-[auto,1fr] gap-x-2 gap-y-1",
								"cla-review-form-section-field-label",
							)}
						>
							<div className="flex gap-4">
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
							</div>
							<div className="flex gap-2">
								<span>ชื่อ-ที่อยู่ (ภาษาไทย/Thai) :</span>
								<div className="border-b border-black border-dotted h-4 flex-1" />
							</div>
							<div className="border-b border-black border-dotted h-4 w-full]" />

							<div className="flex gap-2">
								<span>ชื่อ-ที่อยู่ (อังกฤษ/English) :</span>
								<div className="border-b border-black border-dotted h-4 flex-1" />
							</div>
							<div className="border-b border-black border-dotted h-4 w-full]" />
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="ผลฉบับจริง / Original TR Transfer"
						colSpan={2}
						rowSpan={6}
					>
						<div
							className={cn("space-y-1", "cla-review-form-section-field-label")}
						>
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
						<div
							className={cn(
								"grid grid-cols-[auto,1fr,auto,1fr] gap-x-2 gap-y-1",
								"cla-review-form-section-field-label",
							)}
						>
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
						<div
							className={cn(
								"grid grid-cols-2 gap-x-2 gap-y-1 mt-1",
								"cla-review-form-section-field-label",
							)}
						>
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
						<div
							className={cn(
								"flex items-baseline gap-1",
								"cla-review-form-section-field-label",
							)}
						>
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
						<div
							className={cn("space-y-1", "cla-review-form-section-field-label")}
						>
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
						<div
							className={cn(
								"grid grid-cols-2 gap-1",
								"cla-review-form-section-field-label",
							)}
						>
							{[
								"เพื่อยื่น ขอ อย. / Thai FDA submit",
								"เพื่อทราบผล / General information",
								"ขอใบรับรองสุขอนามัย / Health Certificate",
								"งานวิจัย / Research",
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
						<div
							className={cn(
								"flex items-baseline gap-1",
								"cla-review-form-section-field-label",
							)}
						>
							<span>Name:</span>
							<span className="flex-1 border-b border-black border-dotted"></span>
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="ข้อมูลเพิ่มเติม / More information :"
						colSpan={10}
						rowSpan={6}
					>
						<div
							className={cn("space-y-1", "cla-review-form-section-field-label")}
						>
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
						<div
							className={cn(
								"grid grid-cols-[1fr_1fr] gap-x-1 gap-y-0.5",
								"cla-review-form-section-field-label",
							)}
						>
							{[
								"เงินสด / Cash",
								"เครดิต / Credit",
								"เช็ค / Cheque",
								"เงินโอน / Transfer",
								"บัตรเครดิต / Credit Card",
							].map((l) => (
								<div key={l} className="flex items-center gap-0.5">
									<div className="w-2.5 h-2.5 border border-black shrink-0" />
									<span>{l}</span>
								</div>
							))}
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="ตัวอย่าง / ภาชนะที่ส่งทดสอบ : Sample / Container after tested"
						colSpan={5}
						rowSpan={4}
					>
						<div
							className={cn(
								"space-y-0.5",
								"cla-review-form-section-field-label",
							)}
						>
							{[
								"ขอรับคืนตัวอย่าง / Sample return (ภายใน 15 วันหลังส่งตัวอย่าง)",
								"ขอรับคืนภาชนะบรรจุ / Container return only",
								"ไม่รับคืน / No return",
							].map((l) => (
								<div key={l} className="flex items-center gap-1">
									<div className="w-2.5 h-2.5 border border-black shrink-0" />
									<span>{l}</span>
								</div>
							))}
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title="อุณหภูมิขณะรับตัวอย่าง / Temperature at Sample Received :"
						colSpan={5}
						rowSpan={4}
					>
						<div
							className={cn(
								"space-y-0.5",
								"cla-review-form-section-field-label",
							)}
						>
							{[
								"อุณหภูมิห้อง / Room temperature",
								"แช่เย็น / Chilled",
								"แช่แข็ง / Frozen",
							].map((l) => (
								<div key={l} className="flex items-center gap-1">
									<div className="w-2.5 h-2.5 border border-black shrink-0" />
									<span>{l}</span>
								</div>
							))}
						</div>
					</TestApplication.Section>

					{/* Row 25-26: Sample Delivery Means */}
					<TestApplication.SampleDeliveryMeans />

					{/* Row 6: Sample Table */}
					<TestApplication.SampleTable />

					{/* Row 7: Method & Remark & Totals */}
					<TestApplication.Section
						title="วิธีการทดสอบ / Test method :"
						colSpan={10}
						rowSpan={1}
						layout="horizontal"
					>
						<div
							className={cn(
								"flex gap-4 w-full items-center",
								"cla-review-form-section-field-label",
							)}
						>
							<div className="flex items-center gap-1">
								<div className="w-3 h-3 border border-black" />
								<span>วิธีของห้องปฏิบัติการ / Laboratory method</span>
							</div>
							<div className="flex items-center gap-1 flex-1">
								<div className="w-3 h-3 border border-black shrink-0" />
								<span className="whitespace-nowrap">
									วิธีของลูกค้า / Customer method (โปรดระบุ)
								</span>
							</div>
						</div>
					</TestApplication.Section>

					<TestApplication.Section
						title=""
						colSpan={2}
						rowSpan={3}
						className="p-0"
					>
						<div
							className={cn(
								"grid grid-cols-[1fr,auto] h-full",
								"cla-review-form-section-field-label",
							)}
						>
							<div className="flex flex-col">
								<div className="border-b border-black p-1 flex justify-between items-center">
									<span>ราคา / Price</span>
								</div>
								<div className="border-b border-black p-1 flex justify-between items-center">
									<span>Vat 7%</span>
								</div>
								<div className="p-1 flex justify-between font-bold items-center">
									<span>รวม / Total</span>
								</div>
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
							<div className="border-b border-black border-dotted w-full py-1" />
							<div className="border-b border-black border-dotted w-full py-1" />
						</div>
					</TestApplication.Section>

					{/* Row 8: Footer */}
					<TestApplication.Footer />
				</TestApplication.InfoGrid>
				<TestApplication.DocumentNumber />
			</TestApplication>
		</main>
	);
}
