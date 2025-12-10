import { useFormStatus } from "react-dom";

export default function FormSubmit() {
	const { pending } = useFormStatus();
	return (
		<div className="flex justify-between pt-6 border-t border-border">
			<button
				type="reset"
				disabled={pending}
				className="px-6 py-2 border-2 border-primary text-primary font-semibold rounded hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
			>
				Clear Form
			</button>
			<button
				type="submit"
				disabled={pending}
				className="px-8 py-2 bg-primary text-primary-foreground font-semibold rounded hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
			>
				{pending ? (
					<>
						<span className="inline-block w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
						Processing...
					</>
				) : (
					"Submit Application"
				)}
			</button>
		</div>
	);
}
