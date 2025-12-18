import liff from "@line/liff";

export const initLiff = async (liffId: string) => {
	await liff.init({ liffId });
	return liff;
};
