const test = {
	central_lab_branch: "bangkok",
	company_name_en: "Example Company Ltd.",
	company_name_th: "บริษัทตัวอย่าง จำกัด",
	company_address_en: "123 Main Street, Bangkok",
	company_address_th: "123 ถนนหลัก กรุงเทพฯ",
	tax_company_name: "Example Company Ltd.",
	tax_company_address: "123 Main Street, Bangkok",
	tax_identification_number: "1234567890123", // 13 number digits
	branch_name: "Head Office",
	required_report_in: ["en", "th"], // array type: ["en", "th"] or ["en"] or ["th"]
	original_tr_transfer: true,
	by_post: "report-address", // enum type: ["report-address", "invoice-address", "other"]
	by_post_address: "", // optional, if byPost is "other", then byPostAddress is required
	tr_inform: "email", // enum type: ["email", "fax", "line"]
	contact_person_name: "John Doe",
	contact_person_position: "Manager", // optional
	contact_person_tel: "0123456789", // phone number
	contact_person_fax: "", // optional
	contact_person_mobile: "0123456789", // optional, phone number
	contact_person_line_id: "", // optional
	contact_person_email: "john@example.com", // optional, email address

	objectives: "thai-fda-submit", // enum type: ["thai-fda-submit", "general-information", "research", "health-certificate", "domestic-consume", "export-to-country", "other"]
	objectives_other: "", // optional, if objectives is "other", then objectivesOther is required
	more_information: "show-standard-limitation", // optional, enum type: ["show-standard-limitation", "show-standard-values-and-statement-of-conformity", "the-measurement-uncertainty"]
	standard_limitation: "Standard limit details abc", // optional, if moreInformation is "show-standard-limitation", then standardLimitation is required
	container_after_tested: "sample-return", // enum type: ["sample-return", "container-return", "no-return"]
	temperature_at_sample_received: "chilled", // enum type: ["room", "chilled", "frozen"]
	sample_delivery_means: "clt-staff-pickup", // enum type: ["clt-staff-pickup", "clt-staff-sampling", "hand", "logistic", "other"]
	sample_delivery_means_other: "", // optional, if sampleDeliveryMeans is "other", then sampleDeliveryMeansOther is required
	sample_list: [
		{
			sample_name: "Sample A",
			customer_code: "CUST001",
			quantity_per_container: 10,
			container_unit: "pieces",
			total_container: 5,
			sample_condition: "normal",
			test_item: "Quality test",
		},
	],

	test_method: "lab", // enum type: ["lab", "customer"]
	remark: "Additional notes", // optional
	payment: "transfer", // enum type: ["cash", "cheque", "credit-card", "credit", "transfer"]

	send_by: "John Doe",
};
