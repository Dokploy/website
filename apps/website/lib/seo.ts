// Page metadata → TanStack Router `head()`.
//
// Pages describe their metadata with the same shape they used under Next.js
// (title, description, alternates, openGraph, twitter, robots) and `buildHead`
// resolves it against the site defaults the way Next's metadata API did:
// - `title` goes through the "%s | Dokploy" template unless it is `{ absolute }`
// - `openGraph` / `twitter` set by a page replace the site defaults entirely;
//   a page-level openGraph without title/description falls back to the page's
// - relative image URLs resolve against https://dokploy.com

export const SITE_URL = "https://dokploy.com";

const DEFAULT_TITLE = "Dokploy - Deploy your applications with ease";
const TITLE_TEMPLATE = "%s | Dokploy";
const DEFAULT_DESCRIPTION = "Deploy your applications with ease using Dokploy";

type OpenGraphImage =
	| string
	| { url: string; width?: number; height?: number; alt?: string };

export interface Metadata {
	title?: string | { absolute: string };
	description?: string;
	alternates?: { canonical?: string };
	robots?: { index?: boolean; follow?: boolean };
	openGraph?: {
		title?: string;
		description?: string;
		url?: string;
		type?: string;
		images?: OpenGraphImage | OpenGraphImage[];
	};
	twitter?: {
		card?: string;
		title?: string;
		description?: string;
		images?: string | string[];
	};
}

const defaults = {
	openGraph: {
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
		images: "/og.png",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
		images: ["/og.png"],
	},
} satisfies Metadata;

type MetaTag =
	| { title: string }
	| { name: string; content: string }
	| { property: string; content: string };

const absolute = (url: string) => new URL(url, SITE_URL).toString();
const toArray = <T>(value: T | T[] | undefined): T[] =>
	value === undefined ? [] : Array.isArray(value) ? value : [value];

function resolveTitle(title: Metadata["title"]) {
	if (!title) return DEFAULT_TITLE;
	if (typeof title === "object") return title.absolute;
	return TITLE_TEMPLATE.replace("%s", title);
}

export function buildHead(
	page: Metadata = {},
	extra: { noindex?: boolean } = {},
) {
	const title = resolveTitle(page.title);
	const description = page.description ?? DEFAULT_DESCRIPTION;
	const meta: MetaTag[] = [
		{ title },
		{ name: "description", content: description },
	];

	if (extra.noindex) {
		meta.push({ name: "robots", content: "noindex" });
	} else if (page.robots) {
		meta.push({
			name: "robots",
			content: [
				page.robots.index === false ? "noindex" : "index",
				page.robots.follow === false ? "nofollow" : "follow",
			].join(", "),
		});
	}

	const og = page.openGraph
		? {
				title,
				description,
				...page.openGraph,
			}
		: defaults.openGraph;
	if (og.title) meta.push({ property: "og:title", content: og.title });
	if (og.description)
		meta.push({ property: "og:description", content: og.description });
	if ("url" in og && og.url)
		meta.push({ property: "og:url", content: absolute(og.url) });
	for (const image of toArray<OpenGraphImage>(og.images)) {
		const img = typeof image === "string" ? { url: image } : image;
		meta.push({ property: "og:image", content: absolute(img.url) });
		if (img.width)
			meta.push({ property: "og:image:width", content: String(img.width) });
		if (img.height)
			meta.push({ property: "og:image:height", content: String(img.height) });
		if (img.alt) meta.push({ property: "og:image:alt", content: img.alt });
	}
	if (og.type) meta.push({ property: "og:type", content: og.type });

	const twitter = page.twitter ?? defaults.twitter;
	if (twitter.card) meta.push({ name: "twitter:card", content: twitter.card });
	if (twitter.title)
		meta.push({ name: "twitter:title", content: twitter.title });
	if (twitter.description)
		meta.push({ name: "twitter:description", content: twitter.description });
	for (const image of toArray(twitter.images)) {
		meta.push({ name: "twitter:image", content: absolute(image) });
	}

	const links = page.alternates?.canonical
		? [{ rel: "canonical", href: page.alternates.canonical }]
		: [];

	return { meta, links };
}

/** Head for 404 responses: site defaults plus `noindex`, like Next's not-found. */
export const notFoundHead = () => buildHead({}, { noindex: true });
