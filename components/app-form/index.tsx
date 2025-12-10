import { ToastProvider } from "../base-ui-form/toast";
import RegistrationForm from "./registration";

export default function AppForm() {
	return (
		<ToastProvider>
			<RegistrationForm />
		</ToastProvider>
	);
}
