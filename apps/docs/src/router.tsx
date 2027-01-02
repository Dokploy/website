import { NotFound } from "@/components/not-found";
import { type LoadedPage, preloadPage } from "@/lib/preload-page";
import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
	const router = createTanStackRouter({
		routeTree,
		defaultPreload: "intent",
		scrollRestoration: true,
		defaultNotFoundComponent: NotFound,
	});

	router.options.dehydrate = () => {
		const page = router.state.matches.at(-1)?.loaderData as
			| LoadedPage
			| undefined;
		return page?.path ? { path: page.path, isOpenAPI: page.isOpenAPI } : {};
	};
	router.options.hydrate = async (page) => {
		if (page?.path) await preloadPage(page as LoadedPage).catch(() => {});
	};

	return router;
}
