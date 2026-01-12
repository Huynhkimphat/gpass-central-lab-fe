import Header from "@/components/Header";
import CentralLabApplicationForm from "@/features/application-submit-form";

export default async function HomePage() {
	return (
		<main className="min-h-screen">
			<Header />

			{/* TODO: Utilize React Activity comoponent to prevent child component rerender */}
			<CentralLabApplicationForm />
		</main>
	);
}
