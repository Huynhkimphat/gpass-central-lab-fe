import ApplicationDetailBranches from "@/features/application-detail/branches";
import ApplicationDetailDocumentNumber from "@/features/application-detail/document-number";
import ApplicationDetailFooter from "@/features/application-detail/footer";
import ApplicationDetailHeader from "@/features/application-detail/header";
import ApplicationDetailInfoGrid from "@/features/application-detail/info-grid";
import ApplicationDetailSampleDeliveryMeans from "@/features/application-detail/sample-delivery-means";
import ApplicationDetailSampleTable from "@/features/application-detail/sample-table";
import ApplicationDetailSection from "@/features/application-detail/section";
import ApplicationDetailTitle from "@/features/application-detail/title";

export default function ApplicationDetail({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="application-root w-[1280px] mx-auto p-8 bg-white shadow-lg border border-black text-sm font-sans min-h-[1414px]">
			{children}
		</div>
	);
}

// Attach sub-components
ApplicationDetail.Header = ApplicationDetailHeader;
ApplicationDetail.Title = ApplicationDetailTitle;
ApplicationDetail.Branches = ApplicationDetailBranches;
ApplicationDetail.InfoGrid = ApplicationDetailInfoGrid;
ApplicationDetail.Section = ApplicationDetailSection;
ApplicationDetail.SampleDeliveryMeans = ApplicationDetailSampleDeliveryMeans;
ApplicationDetail.SampleTable = ApplicationDetailSampleTable;
ApplicationDetail.Footer = ApplicationDetailFooter;
ApplicationDetail.DocumentNumber = ApplicationDetailDocumentNumber;
