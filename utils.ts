import { getConfig } from "@/lib/config";

const { basePath, assetDomain } = getConfig();

export const getInternalAssetUrl = (src: string) => {
	return `${basePath}${src}`;
};

export const getAssetUrl = (src: string) => {
	return `${assetDomain}/${src}`;
};
