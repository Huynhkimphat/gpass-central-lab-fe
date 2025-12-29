import TestApplication from "@/body/test-application";
import SquareCheckbox from "@/body/test-application/square-checkbox";
import { cn } from "@/lib/utils";

export default function TestApplicationSampleDeliveryMeans() {
	return (
		<TestApplication.Section
			title="วิธีการจัดส่งตัวอย่าง / Sample Delivery Means :"
			colSpan={12}
			rowSpan={2}
			layout="horizontal"
		>
			<div
				className={cn(
					"grid grid-cols-[1fr_1fr_1fr] gap-x-8 gap-y-1 w-full items-start ml-2",
					"cla-review-form-section-field-label",
				)}
			>
				<div className="space-y-1">
					<div className="flex items-center gap-2">
						<SquareCheckbox bgColor="#f0f4ff" />
						<span>เจ้าหน้าที่ CLT ไปรับ / Pickup by CLT Staff</span>
					</div>
					<div className="flex items-center gap-2">
						<SquareCheckbox bgColor="#f0f4ff" />
						<span>เจ้าหน้าที่ CLT ไปสุ่ม / By CLT Staff Sampling</span>
					</div>
				</div>
				<div className="space-y-1">
					<div className="flex items-center gap-2">
						<SquareCheckbox bgColor="#f0f4ff" />
						<span>ส่งด้วยตนเอง / By hand</span>
					</div>
					<div className="flex items-center gap-2">
						<SquareCheckbox bgColor="#f0f4ff" />
						<span>ส่งทางบริการขนส่งสินค้า / By Logistic</span>
					</div>
				</div>
				<div className="flex items-start gap-2 h-full">
					<SquareCheckbox bgColor="#f0f4ff" />
					<span className="whitespace-nowrap">อื่นๆ / Other :</span>
					<div className="border-b border-black w-32 h-4 flex-1" />
				</div>
			</div>
		</TestApplication.Section>
	);
}
