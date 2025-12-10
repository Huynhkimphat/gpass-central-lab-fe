import { ToastProvider } from "../base-ui-form/toast";
import RegistrationForm from "./registration";
// import CentralLabApplicationForm from "../central-lab-application-form";

export default function AppForm() {
	return (
		<ToastProvider>
			{/* TODO: Utilize React Activity comoponent to prevent child component rerender */}
			<RegistrationForm />
			{/* <CentralLabApplicationForm /> */}
		</ToastProvider>
	);
}
