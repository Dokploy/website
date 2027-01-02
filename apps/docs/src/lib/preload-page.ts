import { docsClient } from "./collections";

export type LoadedPage = { path: string; isOpenAPI: boolean };

export function readySync<T>(promise: Promise<T>) {
	promise.then(
		(value) => Object.assign(promise, { status: "fulfilled", value }),
		() => {},
	);
	return promise;
}

let apiPage: Promise<typeof import("@/components/api-page")> | undefined;

export function loadAPIPage() {
	apiPage ??= readySync(import("@/components/api-page"));
	return apiPage;
}

export const preloadPage = ({ path, isOpenAPI }: LoadedPage) =>
	Promise.all([
		docsClient.getPage(path)?.preload(),
		isOpenAPI ? loadAPIPage().then((m) => m.preloadDocument()) : undefined,
	]);
