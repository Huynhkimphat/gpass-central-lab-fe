"use client";

import { useCallback, useEffect, useState } from "react";
import type { CentralLabApplicationData } from "../../../body/central-lab-application-form/schema";

const STORAGE_KEY = "central-lab-application-draft";
const DEBOUNCE_DELAY = 500;

export const useFormStorage = () => {
	const [formData, setFormData] = useState<Partial<CentralLabApplicationData>>(
		{},
	);
	const [isLoaded, setIsLoaded] = useState(false);

	// Load data from localStorage on mount
	useEffect(() => {
		try {
			const savedData = localStorage.getItem(STORAGE_KEY);
			if (savedData) {
				const parsed = JSON.parse(savedData);
				setFormData(parsed);
			}
		} catch (error) {
			console.error("Error loading form data from localStorage:", error);
		} finally {
			setIsLoaded(true);
		}
	}, []);

	// Save data to localStorage with debouncing
	const saveToStorage = useCallback(
		(data: Partial<CentralLabApplicationData>) => {
			try {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
			} catch (error) {
				console.error("Error saving form data to localStorage:", error);
			}
		},
		[],
	);

	// Update form data and save to storage
	const updateFormData = useCallback(
		(data: Partial<CentralLabApplicationData>) => {
			setFormData((prev) => {
				const updated = { ...prev, ...data };
				// Debounce the save operation
				setTimeout(() => saveToStorage(updated), DEBOUNCE_DELAY);
				return updated;
			});
		},
		[saveToStorage],
	);

	// Clear storage
	const clearStorage = useCallback(() => {
		try {
			localStorage.removeItem(STORAGE_KEY);
			setFormData({});
		} catch (error) {
			console.error("Error clearing form data from localStorage:", error);
		}
	}, []);

	// Get data for a specific step
	const getStepData = useCallback(
		<T extends keyof CentralLabApplicationData>(stepKey: T) => {
			return formData[stepKey];
		},
		[formData],
	);

	// Update data for a specific step
	const updateStepData = useCallback(
		<T extends keyof CentralLabApplicationData>(
			stepKey: T,
			data: CentralLabApplicationData[T],
		) => {
			updateFormData({ [stepKey]: data } as Partial<CentralLabApplicationData>);
		},
		[updateFormData],
	);

	return {
		formData,
		isLoaded,
		updateFormData,
		clearStorage,
		getStepData,
		updateStepData,
	};
};
