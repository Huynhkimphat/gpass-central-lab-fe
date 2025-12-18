import CentralLabApplicationForm from "@/body/central-lab-application-form";
import RegistrationForm from "@/body/registration-form";
import { ToastProvider } from "@/components/base-ui-form/toast";
import { getConfig } from "@/lib/config";

export default function AppForm() {
	const { apiUrl, liffId } = getConfig();

	return (
		<ToastProvider>
			{/* TODO: Utilize React Activity comoponent to prevent child component rerender */}
			{/* <RegistrationForm /> */}
			<CentralLabApplicationForm apiUrl={apiUrl} liffId={liffId} />
		</ToastProvider>
	);
}
