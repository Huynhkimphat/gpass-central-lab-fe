export const centralLabBranchOptions = [
	{ value: "bangkok", label: "Bangkok Branch" },
	{ value: "chiang-mai", label: "Chiang Mai Branch" },
	{ value: "khon-kaen", label: "Khon Kaen Branch" },
	{ value: "songkhla", label: "Songkhla Branch" },
	{ value: "chachoengsao", label: "Chachoengsao Branch" },
	{ value: "samut-sakhon", label: "Samut Sakhon Branch" },
];

export const requiredReportInOptions = [
	{ value: "th", label: "Thai" },
	{ value: "en", label: "English" },
];

export const trInformOptions = [
	{ value: "email", label: "Email" },
	{ value: "fax", label: "Fax" },
	{ value: "line", label: "LINE" },
];

export const byPostOptions = [
	{ value: "report-address", label: "Use Report Address" },
	{ value: "invoice-address", label: "Use Invoice Address" },
	{ value: "other", label: "Other Address" },
];

export const objectivesOptions = [
	{ value: "thai-fda-submit", label: "Thai FDA Submit" },
	{ value: "general-information", label: "General Information" },
	{ value: "research", label: "Research" },
	{ value: "health-certificate", label: "Health Certificate" },
	{ value: "domestic-consume", label: "Domestic Consume" },
	{ value: "export-to-country", label: "Export to Country" },
	{ value: "other", label: "Other" },
];

export const moreInformationOptions = [
	{
		value: "show-standard-limitation",
		label: "Show Standard Limitation (please specify)",
	},
	{
		value: "show-standard-values-and-statement-of-conformity",
		label: "Show Standard Values and Statement of Conformity (Charge)",
	},
	{
		value: "the-measurement-uncertainty",
		label: "The Measurement Uncertainty (Charge)",
	},
];

export const containerAfterTestedOptions = [
	{
		value: "sample-return",
		label: "Sample Return (Within 15 days after sample submission)",
	},
	{ value: "container-return", label: "Container Return Only" },
	{ value: "no-return", label: "No Return" },
];

export const temperatureAtSampleReceivedOptions = [
	{ value: "room", label: "Room Temperature" },
	{ value: "chilled", label: "Chilled" },
	{ value: "frozen", label: "Frozen" },
];

export const sampleDeliveryMeansOptions = [
	{ value: "clt-staff-pickup", label: "Pickup by CLT Staff" },
	{ value: "clt-staff-sampling", label: "By CLT Staff Sampling" },
	{ value: "hand", label: "By Hand" },
	{ value: "logistic", label: "By Logistic" },
	{ value: "other", label: "Other" },
];

export const sampleConditionOptions = [
	{ value: "normal", label: "Normal" },
	{ value: "special", label: "Special" },
];

export const testMethodOptions = [
	{ value: "lab", label: "Laboratory Method" },
	{ value: "customer", label: "Customer Method" },
];

export const paymentOptions = [
	{ value: "cash", label: "Cash" },
	{ value: "cheque", label: "Cheque" },
	{ value: "credit-card", label: "Credit Card" },
	{ value: "credit", label: "Credit" },
	{ value: "transfer", label: "Transfer" },
];
