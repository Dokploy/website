import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";
import { Outlet, createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useFumadocsLoader } from "fumadocs-core/source/client";
import { DocsLayout } from "fumadocs-ui/layouts/docs";

export const Route = createFileRoute("/docs")({
	component: Layout,
	loader: () => serverLoader(),
	// the page tree is the same for every page, load it once
	staleTime: Number.POSITIVE_INFINITY,
});

const serverLoader = createServerFn({
	method: "GET",
}).handler(async () => ({
	pageTree: await source.serializePageTree(source.getPageTree()),
}));

function Layout() {
	const { pageTree } = useFumadocsLoader(Route.useLoaderData());

	return (
		<DocsLayout tree={pageTree} {...baseOptions()}>
			<Outlet />
		</DocsLayout>
	);
}
