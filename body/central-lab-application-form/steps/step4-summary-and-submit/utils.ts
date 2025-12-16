import { EMPTY_VALUE } from "@/lib/constant";

// Helper function to get central lab branch display name
export const getCentralLabDisplayName = (branch: string): string => {
	const branchMap: Record<string, string> = {
		bangkok: "Bangkok Branch",
		"chiang-mai": "Chiang Mai Branch",
		"khon-kaen": "Khon Kaen Branch",
		songkhla: "Songkhla Branch",
		chachoengsao: "Chachoengsao Branch",
		"samut-sakhon": "Samut Sakhon Branch",
	};
	return branchMap[branch] || branch;
};

// Helper function to get trInform display name
export const getTrInformDisplayName = (method: string): string => {
	const methodMap: Record<string, string> = {
		email: "Email",
		fax: "Fax",
		line: "LINE",
	};
	return methodMap[method] || method;
};

// Helper function to get byPost display name
export const getByPostDisplayName = (option: string): string => {
	const optionMap: Record<string, string> = {
		"report-address": "Use Report Address",
		"invoice-address": "Use Invoice Address",
		other: "Other Address",
	};
	return optionMap[option] || option;
};

// Helper function to format required report in languages
export const formatRequiredReportIn = (languages: string[]): string => {
	if (!languages || languages.length === 0) return EMPTY_VALUE;
	const formatted = languages
		.map((lang) => (lang === "th" ? "Thai" : "English"))
		.join(", ");
	return formatted;
};

// Helper function to get objectives display name
export const getObjectivesDisplayName = (objective: string): string => {
	const objectiveMap: Record<string, string> = {
		"thai-fda-submit": "Thai FDA Submit",
		"general-information": "General Information",
		research: "Research",
		"health-certificate": "Health Certificate",
		"domestic-consume": "Domestic Consume",
		"export-to-country": "Export to Country",
		other: "Other",
	};
	return objectiveMap[objective] || objective;
};

// Helper function to get more information display name
export const getMoreInformationDisplayName = (info: string): string => {
	const infoMap: Record<string, string> = {
		"show-standard-limitation": "Show Standard Limitation (please specify)",
		"show-standard-values-and-statement-of-conformity":
			"Show Standard Values and Statement of Conformity (Charge)",
		"the-measurement-uncertainty": "The Measurement Uncertainty (Charge)",
	};
	return infoMap[info] || info;
};

// Helper function to get container after tested display name
export const getContainerAfterTestedDisplayName = (option: string): string => {
	const optionMap: Record<string, string> = {
		"sample-return": "Sample Return (Within 15 days after sample submission)",
		"container-return": "Container Return Only",
		"no-return": "No Return",
	};
	return optionMap[option] || option;
};

// Helper function to get temperature display name
export const getTemperatureDisplayName = (temp: string): string => {
	const tempMap: Record<string, string> = {
		room: "Room Temperature",
		chilled: "Chilled",
		frozen: "Frozen",
	};
	return tempMap[temp] || temp;
};

// Helper function to get sample delivery means display name
export const getSampleDeliveryMeansDisplayName = (means: string): string => {
	const meansMap: Record<string, string> = {
		"clt-staff-pickup": "Pickup by CLT Staff",
		"clt-staff-sampling": "By CLT Staff Sampling",
		hand: "By Hand",
		logistic: "By Logistic",
		other: "Other",
	};
	return meansMap[means] || means;
};

// Helper function to get sample condition display name
export const getSampleConditionDisplayName = (condition: string): string => {
	const conditionMap: Record<string, string> = {
		normal: "Normal",
		special: "Special",
	};
	return conditionMap[condition] || condition;
};
