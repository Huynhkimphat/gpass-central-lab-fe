"use client";

import type React from "react";
import { createContext, useContext, useState } from "react";
import type { CentralLabApplicationData } from "./schema";

interface FormContextValue {
	formData: Partial<CentralLabApplicationData>;
	errors: Record<string, string>;
	isSubmitting: boolean;
	updateFormData: (data: Partial<CentralLabApplicationData>) => void;
	setErrors: (errors: Record<string, string>) => void;
	setIsSubmitting: (isSubmitting: boolean) => void;
	clearErrors: () => void;
}

const FormContext = createContext<FormContextValue | undefined>(undefined);

export const useFormContext = () => {
	const context = useContext(FormContext);
	if (!context) {
		throw new Error("useFormContext must be used within FormProvider");
	}
	return context;
};

interface FormProviderProps {
	children: React.ReactNode;
	initialData?: Partial<CentralLabApplicationData>;
}

export const FormProvider = ({ children, initialData }: FormProviderProps) => {
	const [formData, setFormData] = useState<Partial<CentralLabApplicationData>>(
		initialData || {},
	);
	const [errors, setErrors] = useState<Record<string, string>>({});
	const [isSubmitting, setIsSubmitting] = useState(false);

	const updateFormData = (data: Partial<CentralLabApplicationData>) => {
		setFormData((prev) => ({ ...prev, ...data }));
	};

	const clearErrors = () => {
		setErrors({});
	};

	const value: FormContextValue = {
		formData,
		errors,
		isSubmitting,
		updateFormData,
		setErrors,
		setIsSubmitting,
		clearErrors,
	};

	return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
};
