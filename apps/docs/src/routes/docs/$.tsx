import { CopyMarkdownButton } from "@/components/copy-markdown-button";
import { useMDXComponents } from "@/components/mdx";
import { docsClient } from "@/lib/collections";
import { baseUrl, getPageImage, pageTitle } from "@/lib/shared";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import {
	DocsBody,
	DocsDescription,
	DocsPage,
	DocsTitle,
} from "fumadocs-ui/layouts/notebook/page";
import type { MDXComponents } from "mdx/types";
import { Suspense, lazy, use } from "react";

// only API reference pages need the OpenAPI UI: keep it out of the bundle of other pages
const loadAPIPage = () => import("@/components/api-page");
const OpenAPIPage = lazy(() =>
	loadAPIPage().then((m) => ({ default: m.OpenAPIPage })),
);

export const Route = createFileRoute("/docs/$")({
	component: Page,
	loader: async ({ params }) => {
		const slugs = (params._splat ?? "")
			.split("/")
			.filter((segment) => segment.length > 0);
		const data = await serverLoader({ data: slugs });
		await Promise.all([
			docsClient.getPage(data.path)?.preload(),
			data.isOpenAPI ? loadAPIPage() : undefined,
		]);
		return data;
	},
	head: ({ loaderData }) => {
		if (!loaderData)
			return { meta: [{ title: "404: This page could not be found." }] };
		const title = pageTitle(loaderData.title);
		const image = `${baseUrl}${loaderData.imageUrl}`;
		const meta = [
			{ title },
			{ property: "og:title", content: title },
			{ property: "og:image", content: image },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: title },
			{ name: "twitter:image", content: image },
		];
		if (loaderData.description) {
			meta.push(
				{ name: "description", content: loaderData.description },
				{ property: "og:description", content: loaderData.description },
				{ name: "twitter:description", content: loaderData.description },
			);
		}
		return { meta };
	},
});

const serverLoader = createServerFn({
	method: "GET",
})
	.validator((slugs: string[]) => slugs)
	.handler(async ({ data: slugs }) => {
		const { source, getLLMText } = await import("@/lib/source");
		const page = source.getPage(slugs);
		if (!page) throw notFound();

		const { openapi } = await import("@/lib/openapi");
		const { preloaded } = await openapi.preloadOpenAPIPage(page);

		return {
			path: page.path,
			title: page.data.title,
			description: page.data.description,
			full: page.data.full,
			isOpenAPI: page.data._openapi !== undefined,
			imageUrl: getPageImage(page).url,
			markdown: await getLLMText(page),
			openapiPreloaded: preloaded,
		};
	});

function Content({
	path,
	title,
	description,
	full,
	markdown,
	components,
}: {
	path: string;
	title?: string;
	description?: string;
	full?: boolean;
	markdown: string;
	components?: MDXComponents;
}) {
	const page = docsClient.getPage(path);
	if (!page) throw new Error(`unknown page: ${path}`);

	const { toc } = use(page.load());
	const MDX = page.body;

	return (
		<DocsPage
			toc={toc}
			full={full}
			breadcrumb={{ className: "docs-breadcrumb" }}
			footer={{ className: "docs-footer" }}
		>
			<header className="flex flex-col gap-3 border-b border-dashed border-fd-border pb-6">
				<div className="flex flex-wrap items-start justify-between gap-3">
					<DocsTitle className="text-3xl sm:text-4xl">{title}</DocsTitle>
					<CopyMarkdownButton markdown={markdown} />
				</div>
				<DocsDescription className="mb-0 text-base sm:text-lg">
					{description}
				</DocsDescription>
			</header>
			<DocsBody>
				<MDX components={useMDXComponents(components)} />
			</DocsBody>
		</DocsPage>
	);
}

function Page() {
	const { openapiPreloaded, isOpenAPI: _, ...data } = Route.useLoaderData();

	return (
		<Suspense>
			<Content
				{...data}
				components={{
					OpenAPIPage: (props) => (
						<OpenAPIPage {...props} preloaded={openapiPreloaded} />
					),
					// older generated pages (content/docs/api/reference-*.mdx) still use `<APIPage hasHead />`
					APIPage: ({ hasHead, ...props }) => (
						<OpenAPIPage
							showTitle={hasHead}
							{...props}
							preloaded={openapiPreloaded}
						/>
					),
				}}
			/>
		</Suspense>
	);
}
