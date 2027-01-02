import { CopyMarkdownButton } from "@/components/copy-markdown-button";
import { useMDXComponents } from "@/components/mdx";
import { docsClient } from "@/lib/collections";
import { loadAPIPage, preloadPage } from "@/lib/preload-page";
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
import { type ComponentProps, Suspense, use } from "react";

// only API reference pages need the OpenAPI UI: keep it out of the bundle of other pages
function OpenAPIPage(
	props: ComponentProps<Awaited<ReturnType<typeof loadAPIPage>>["OpenAPIPage"]>,
) {
	const { OpenAPIPage: Component } = use(loadAPIPage());
	return <Component {...props} />;
}

export const Route = createFileRoute("/docs/$")({
	component: Page,
	loader: async ({ params }) => {
		const slugs = (params._splat ?? "")
			.split("/")
			.filter((segment) => segment.length > 0);
		const data = await serverLoader({ data: slugs });
		await preloadPage(data);
		return data;
	},
	head: ({ loaderData }) => {
		if (!loaderData)
			return {
				meta: [
					{ title: "404: This page could not be found." },
					{ name: "robots", content: "noindex" },
				],
			};
		const title = pageTitle(
			docTitle(loaderData.title, loaderData.slugs, loaderData.isIndex),
		);
		const description =
			loaderData.description ||
			(loaderData.isOpenAPI
				? `Dokploy API reference for the ${loaderData.title} endpoints: requests, parameters and responses.`
				: undefined);
		const url = `${baseUrl}${loaderData.url}`;
		const image = `${baseUrl}${loaderData.imageUrl}`;
		const meta = [
			{ title },
			{ property: "og:title", content: title },
			{ property: "og:url", content: url },
			{ property: "og:type", content: "article" },
			{ property: "og:site_name", content: "Dokploy Docs" },
			{ property: "og:image", content: image },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: title },
			{ name: "twitter:image", content: image },
		];
		if (description) {
			meta.push(
				{ name: "description", content: description },
				{ property: "og:description", content: description },
				{ name: "twitter:description", content: description },
			);
		}
		return { meta, links: [{ rel: "canonical", href: url }] };
	},
});

/**
 * The CLI and API sections reuse names from the core docs ("Application",
 * "Domains"), and pages in different folders share names ("Backups",
 * "Cloudflare"), so the section or folder goes into the <title> to keep every
 * title unique.
 */
function docTitle(title: string, slugs: string[], isIndex: boolean) {
	const [section, ...rest] = slugs;
	if (section === "cli") return rest.length ? `${title} – CLI` : "Dokploy CLI";
	if (section === "api")
		return rest.length ? `${title} – API Reference` : "API Reference";
	if (isIndex && rest.length && GENERIC_TITLES.has(title))
		return `${title} – ${humanize(rest[rest.length - 1])}`;
	const folder =
		!isIndex && rest.length > 1 ? rest[rest.length - 2] : undefined;
	if (!folder) return title;
	const folderName = humanize(folder);
	return title.toLowerCase().includes(folderName.toLowerCase())
		? title
		: `${title} – ${folderName}`;
}

const GENERIC_TITLES = new Set(["Introduction", "Overview"]);
const ACRONYMS = new Set(["api", "cli", "dns", "ssh", "ai", "s3", "sso"]);

const humanize = (slug: string) =>
	slug
		.split("-")
		.map((w) =>
			ACRONYMS.has(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1),
		)
		.join(" ");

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
			url: page.url,
			slugs: page.slugs,
			isIndex: /(^|\/)index\.mdx?$/.test(page.path),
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
			<header className="flex flex-col gap-3 border-b border-fd-border pb-6">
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
				}}
			/>
		</Suspense>
	);
}
