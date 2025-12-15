import CentralLabApplicationForm from "@/body/central-lab-application-form";
import RegistrationForm from "@/body/registration-form";
import { ToastProvider } from "@/components/base-ui-form/toast";

export default function AppForm() {
	return (
		<ToastProvider>
			{/* TODO: Utilize React Activity comoponent to prevent child component rerender */}
			{/* <RegistrationForm /> */}
			<CentralLabApplicationForm />
		</ToastProvider>
	);
}
