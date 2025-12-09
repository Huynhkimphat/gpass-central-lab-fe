import RegistrationForm from "./app-form/registration-form";
import { ToastProvider } from "./base-ui-form/toast";

export default function AppForm() {
	return (
		<ToastProvider>
			<RegistrationForm />
		</ToastProvider>
	);
}
