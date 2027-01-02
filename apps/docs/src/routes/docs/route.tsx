import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";
import { Outlet, createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useFumadocsLoader } from "fumadocs-core/source/client";
import { useSidebar } from "fumadocs-ui/components/sidebar/base";
import { DocsLayout } from "fumadocs-ui/layouts/notebook";
import {
	FullSearchTrigger,
	type FullSearchTriggerProps,
	SearchTrigger,
} from "fumadocs-ui/layouts/shared/slots/search-trigger";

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

function HeaderSearch(props: FullSearchTriggerProps) {
	return useSidebar().collapsed ? <FullSearchTrigger {...props} /> : null;
}

function Layout() {
	const { pageTree } = useFumadocsLoader(Route.useLoaderData());

	return (
		<DocsLayout
			tree={pageTree}
			{...baseOptions()}
			slots={{ searchTrigger: { sm: SearchTrigger, full: HeaderSearch } }}
			sidebar={{
				banner: <FullSearchTrigger hideIfDisabled className="max-md:hidden" />,
			}}
		>
			<Outlet />
		</DocsLayout>
	);
}
