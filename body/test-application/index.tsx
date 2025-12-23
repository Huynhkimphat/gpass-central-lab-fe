import TestApplicationBranches from "@/body/test-application/branches";
import TestApplicationFooter from "@/body/test-application/footer";
import TestApplicationHeader from "@/body/test-application/header";
import TestApplicationInfoGrid from "@/body/test-application/info-grid";
import TestApplicationSampleTable from "@/body/test-application/sample-table";
import TestApplicationSection from "@/body/test-application/section";
import TestApplicationTitle from "@/body/test-application/title";

export default function TestApplication({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="max-w-[1000px] mx-auto p-8 bg-white shadow-lg border border-black text-sm font-sans min-h-[1414px]">
			{children}
		</div>
	);
}

// Attach sub-components
TestApplication.Header = TestApplicationHeader;
TestApplication.Title = TestApplicationTitle;
TestApplication.Branches = TestApplicationBranches;
TestApplication.InfoGrid = TestApplicationInfoGrid;
TestApplication.Section = TestApplicationSection;
TestApplication.SampleTable = TestApplicationSampleTable;
TestApplication.Footer = TestApplicationFooter;
