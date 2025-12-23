"use client";
import type React from "react";
import { cn } from "@/lib/utils";

// --- Sub-components for Compound Pattern ---

const TestApplicationHeader = () => {
	return (
		<div className="flex justify-between items-start border-b pb-4 mb-4">
			<div className="flex gap-4">
				<div className="w-16 h-16 bg-gray-200 flex items-center justify-center text-[10px] font-bold border border-black">
					LOGO
				</div>
				<div className="leading-tight">
					<h1 className="text-xl font-bold">
						บริษัท ห้องปฏิบัติการกลาง (ประเทศไทย) จำกัด
					</h1>
					<h2 className="text-lg">Central Laboratory (Thailand) Co., Ltd.</h2>
					<p className="text-sm">www.centrallabthai.com</p>
					<p className="text-xs">เลขประจำตัวผู้เสียภาษี / TAX ID 0105546096453</p>
				</div>
			</div>
			<div className="border border-black p-2 text-xs min-w-[200px]">
				<div className="text-center font-bold border-b border-black mb-1 pb-1">
					สำหรับเจ้าหน้าที่ / Staff only
				</div>
				<div className="grid grid-cols-[auto,1fr] gap-x-2 gap-y-1">
					<span>TA :</span>{" "}
					<span className="border-b border-black border-dotted h-3 w-full"></span>
					<span>วันที่รับตัวอย่าง :</span>{" "}
					<span className="border-b border-black border-dotted h-3 w-full"></span>
					<span>วันที่นัดรับผล :</span>{" "}
					<span className="border-b border-black border-dotted h-3 w-full"></span>
					<span>SO :</span>{" "}
					<span className="border-b border-black border-dotted h-3 w-full"></span>
				</div>
			</div>
		</div>
	);
};

const TestApplicationTitle = () => (
	<div className="text-center mb-6 relative">
		<h2 className="text-2xl font-bold uppercase underline">
			ใบคำขอรับบริการ / TEST APPLICATION
		</h2>
		<div className="absolute top-0 right-0 text-xs">
			แผ่นที่{" "}
			<span className="border-b border-black w-8 inline-block text-center">
				/
			</span>
		</div>
	</div>
);

const TestApplicationBranches = () => {
	return (
		<div className="grid grid-cols-2 gap-4 text-[10px] mb-4">
			{/* Column 1 */}
			<div className="space-y-1">
				<div className="flex items-start gap-2">
					<div className="w-4 h-4 border border-black shrink-0" />
					<div>
						<p className="font-bold">TABK สาขากรุงเทพ / Bangkok Branch</p>
						<p>2179 ถ.พหลโยธิน แขวงลาดยาว เขตจตุจักร กรุงเทพมหานคร 10900</p>
						<p>
							Tel. 02-9406881-3, 02-5614388 Fax. 02-5794895, E-mail :
							sample_bk1@centrallabthai.com
						</p>
					</div>
				</div>
				<div className="flex items-start gap-2">
					<div className="w-4 h-4 border border-black shrink-0" />
					<div>
						<p className="font-bold">TAKK สาขาขอนแก่น / Khon Kaen Branch</p>
						<p>117/4 หมู่ 14 ต.ในเมือง อ.เมืองขอนแก่น จ.ขอนแก่น 40000</p>
						<p>
							Tel. 043-247704-6, 086-3419272 Fax. 043-247703, E-mail :
							centrallabthai-kk@hotmail.com
						</p>
					</div>
				</div>
				<div className="flex items-start gap-2">
					<div className="w-4 h-4 border border-black shrink-0" />
					<div>
						<p className="font-bold">
							TACS สาขาฉะเชิงเทรา / Chachoengsao Branch
						</p>
						<p>36/6 หมู่ 8 ต.ท่าสะอ้าน อ.บางปะกง จ.ฉะเชิงเทรา 24130</p>
						<p>
							Tel. 038-533476-9 Fax. 038-533475, E-mail :
							sample_cs@centrallabthai.com
						</p>
					</div>
				</div>
			</div>
			{/* Column 2 */}
			<div className="space-y-1">
				<div className="flex items-start gap-2">
					<div className="w-4 h-4 border border-black shrink-0" />
					<div>
						<p className="font-bold">TACM สาขาเชียงใหม่ / Chiang Mai Branch</p>
						<p>164/86 หมู่ 3 ต.ดอนแก้ว อ.แม่ริม จ.เชียงใหม่ 50180</p>
						<p>
							Tel. 053-896131, 086-3419271 Fax. 053-896052, E-mail :
							sample_cm@centrallabthai.com
						</p>
					</div>
				</div>
				<div className="flex items-start gap-2">
					<div className="w-4 h-4 border border-black shrink-0" />
					<div>
						<p className="font-bold">TASK สาขาสงขลา / Songkhla Branch</p>
						<p>9/116 ถ.กาญจนวนิช ต.เขารูปช้าง อ.เมืองสงขลา จ.สงขลา 90110</p>
						<p>
							Tel. 074-558871-3, 086-3771636 Fax. 074-558870, E-mail :
							sample_sk@centrallabthai.com
						</p>
					</div>
				</div>
				<div className="flex items-start gap-2">
					<div className="w-4 h-4 border border-black shrink-0" />
					<div>
						<p className="font-bold">TASS สาขาสมุทรสาคร / Samut Sakhon Branch</p>
						<p>23/13 หมู่ 9 ต.โคกขาม อ.เมืองสมุทรสาคร จ.สมุทรสาคร 74000</p>
						<p>
							Tel. 034-410881-3 Fax. 034-410884, E-mail :
							sample_ss@centrallabthai.com
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

const TestApplicationInfoGrid = ({
	children,
}: {
	children: React.ReactNode;
}) => (
	<div className="grid grid-cols-12 border-t border-l border-black">
		{children}
	</div>
);

const TestApplicationSection = ({
	title,
	children,
	className,
	colSpan = 12,
	rowSpan = 1,
	layout = "vertical",
}: {
	title: string;
	children: React.ReactNode;
	className?: string;
	colSpan?: number;
	rowSpan?: number;
	layout?: "vertical" | "horizontal";
}) => {
	const colSpanClasses: Record<number, string> = {
		1: "col-span-1",
		2: "col-span-2",
		3: "col-span-3",
		4: "col-span-4",
		5: "col-span-5",
		6: "col-span-6",
		7: "col-span-7",
		8: "col-span-8",
		9: "col-span-9",
		10: "col-span-10",
		11: "col-span-11",
		12: "col-span-12",
	};
	const rowSpanClasses: Record<number, string> = {
		1: "row-span-1",
		2: "row-span-2",
		3: "row-span-3",
		4: "row-span-4",
		5: "row-span-5",
		6: "row-span-6",
		7: "row-span-7",
		8: "row-span-8",
		9: "row-span-9",
		10: "row-span-10",
	};

	if (layout === "horizontal") {
		return (
			<div
				className={cn(
					"border-r border-b border-black flex items-stretch",
					colSpanClasses[colSpan] || "col-span-12",
					rowSpanClasses[rowSpan] || "row-span-1",
					className,
				)}
			>
				<div className="bg-gray-100 p-1 flex items-center justify-center font-bold text-[10px] border-r border-black min-w-[200px] text-center">
					{title}
				</div>
				<div className="flex-1 p-1 flex items-center">{children}</div>
			</div>
		);
	}

	return (
		<div
			className={cn(
				"border-r border-b border-black p-1",
				colSpanClasses[colSpan] || "col-span-12",
				rowSpanClasses[rowSpan] || "row-span-1",
				className,
			)}
		>
			{title && (
				<div className="bg-gray-100 -m-1 mb-1 p-0.5 text-center font-bold text-[10px] border-b border-black">
					{title}
				</div>
			)}
			<div className="min-h-[40px]">{children}</div>
		</div>
	);
};

const TestApplicationSampleTable = () => {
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
};

const TestApplicationFooter = () => {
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
};

// --- Root Component ---

const TestApplication = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="max-w-[1000px] mx-auto p-8 bg-white shadow-lg border border-black text-sm font-sans min-h-[1414px]">
			{children}
		</div>
	);
};

// Attach sub-components
TestApplication.Header = TestApplicationHeader;
TestApplication.Title = TestApplicationTitle;
TestApplication.Branches = TestApplicationBranches;
TestApplication.InfoGrid = TestApplicationInfoGrid;
TestApplication.Section = TestApplicationSection;
TestApplication.SampleTable = TestApplicationSampleTable;
TestApplication.Footer = TestApplicationFooter;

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
