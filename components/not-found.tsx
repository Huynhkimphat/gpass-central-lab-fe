import Link from "next/link";
import { Button } from "@/components/base-ui-form/button";
import Image from "@/components/image";

export const NotFound = async () => {
	return (
		<div className="flex-1 w-full max-w-[1376px] mx-auto flex items-center flex-col mt-(--header-height-mobile) py-16 pb-16 lg:mt-0 xl:pt-0 xl:pb-0 lg:flex-row">
			<div className="w-full flex-1 lg:py-24 lg:px-8 flex justify-center items-center">
				<div className="max-w-[528px] relative scale-90 lg:scale-100">
					<Image
						internalAsset
						src="/404-bg-overlay.png"
						width={768}
						height={768}
						alt="overlay"
						className="absolute top-0 left-0 -translate-x-[calc(50%-10px)] -translate-y-[calc(50%-20px)] -z-1 w-3xl h-3xl hidden lg:block"
					/>
					<h2 className="text-4xl mb-4 font-semibold text-neutral-900 md:text-5xl whitespace-pre-line">
						Page Not Found
					</h2>
					<p className="mb-10 leading-relaxed text-lg text-neutral-600 md:text-lg whitespace-pre-line">
						We can't find the page you're looking for. It might be deleted,
						renamed, or never existed.
					</p>
					<Link href="/">
						<Button className="gap-2 text-blue-500 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-base font-bold border border-blue-500">
							Back to Homepage
							<Image
								internalAsset
								src="/home.svg"
								width={22}
								height={22}
								alt="Home"
							/>
						</Button>
					</Link>
				</div>
			</div>
			<div className="w-full flex-1 p-5 lg:p-8 mt-16 lg:mt-0">
				<Image
					internalAsset
					src="/404-image-mobile.png"
					width={361}
					height={240}
					alt="Banner"
					className="w-full h-auto aspect-[361/240] max-w-[528px] mx-auto object-cover rounded-2xl lg:hidden"
				/>
				<Image
					internalAsset
					src="/404-image-pc.png"
					width={688}
					height={912}
					alt="Banner"
					className="w-full max-w-[688px] h-[calc(80vh)] max-h-[912px] object-cover rounded-2xl hidden lg:block"
				/>
			</div>
		</div>
	);
};
