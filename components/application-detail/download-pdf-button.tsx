"use client";
import { Button } from "@base-ui/react/button";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { Download, Loader2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function DownloadPdfButton() {
	const [isGenerating, setIsGenerating] = useState(false);

	const handleDownloadPdf = async () => {
		const element = document.getElementById("printable-form");
		if (!element) return;

		try {
			setIsGenerating(true);

			// Ensure all fonts are loaded before capture
			await document.fonts.ready;

			// Capture the element using html2canvas
			const canvas = await html2canvas(element, {
				scale: 2, // Increase scale for better resolution
				useCORS: true, // Handle cross-origin images if any
				logging: false,
				backgroundColor: "#ffffff",
				width: 1280, // Force the width to match the form container precisely
				onclone: (clonedDoc) => {
					const clonedElement = clonedDoc.getElementById("printable-form");
					if (clonedElement) {
						// Ensure the cloned element has fixed width for capture
						clonedElement.style.width = "1280px";
						clonedElement.style.margin = "0";

						// Remove shadows and potentially other UI elements that shouldn't be in the PDF
						const shadowElements = clonedElement.querySelectorAll(".shadow-lg");
						for (const el of shadowElements) {
							el.classList.remove("shadow-lg");
						}
					}
				},
			});

			const imgData = canvas.toDataURL("image/png");

			// Initialize jsPDF with A4 format
			const pdf = new jsPDF({
				orientation: "portrait",
				unit: "mm",
				format: "a4",
			});

			const pdfWidth = pdf.internal.pageSize.getWidth();
			const pdfHeight = pdf.internal.pageSize.getHeight();

			const imgProps = pdf.getImageProperties(imgData);
			const imgWidth = pdfWidth;
			const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

			// Scaling logic to ensure it fits within 1 A4 page
			let finalWidth = imgWidth;
			let finalHeight = imgHeight;
			let xOffset = 0;
			let yOffset = 0;

			if (imgHeight > pdfHeight) {
				// If content is taller than A4, scale down to fit height
				finalHeight = pdfHeight;
				finalWidth = (imgProps.width * pdfHeight) / imgProps.height;
				xOffset = (pdfWidth - finalWidth) / 2;
			} else {
				// Center vertically if it's shorter than A4
				yOffset = (pdfHeight - imgHeight) / 2;
			}

			pdf.addImage(imgData, "PNG", xOffset, yOffset, finalWidth, finalHeight);

			// Download the PDF
			pdf.save(
				`test-application-${new Date().toISOString().split("T")[0]}.pdf`,
			);
		} catch (error) {
			console.error("Error generating PDF:", error);
		} finally {
			setIsGenerating(false);
		}
	};

	return (
		<div className="fixed top-8 right-8 z-50 no-print">
			<div className="flex gap-2 bg-white/80 backdrop-blur-sm p-2 rounded-lg border border-border shadow-lg">
				<Button
					onClick={handleDownloadPdf}
					disabled={isGenerating}
					className={cn(
						"flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed",
					)}
				>
					{isGenerating ? (
						<>
							<Loader2 className="h-4 w-4 animate-spin" />
							<span>Generating PDF...</span>
						</>
					) : (
						<>
							<Download className="h-4 w-4" />
							<span>Download PDF</span>
						</>
					)}
				</Button>
			</div>
		</div>
	);
}
