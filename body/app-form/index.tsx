import { ToastProvider } from "../../components/base-ui-form/toast";
import CentralLabApplicationForm from "../central-lab-application-form";
import RegistrationForm from "../registration-form";

export default function AppForm() {
	return (
		<ToastProvider>
			{/* TODO: Utilize React Activity comoponent to prevent child component rerender */}
			{/* <RegistrationForm /> */}
			<CentralLabApplicationForm />
		</ToastProvider>
	);
}
