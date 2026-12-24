// Page metadata → TanStack Router `head()`.
//
// Pages describe their metadata with the same shape they used under Next.js
// (title, description, alternates, openGraph, twitter, robots) and `buildHead`
// resolves it against the site defaults the way Next's metadata API did:
// - `title` goes through the "%s | Dokploy" template unless it is `{ absolute }`
//   or already contains "Dokploy"
// - og/twitter tags default to the page's own title, description and canonical;
//   fields a page sets override them, and /og.png is the fallback image
// - the canonical defaults to https://dokploy.com + the route's pathname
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

const absolute = (url: string) =>
	/^https?:\/\//.test(url) ? url : new URL(url, SITE_URL).toString();
const toArray = <T>(value: T | T[] | undefined): T[] =>
	value === undefined ? [] : Array.isArray(value) ? value : [value];

function resolveTitle(title: Metadata["title"]) {
	if (!title) return DEFAULT_TITLE;
	if (typeof title === "object") return title.absolute;
	// Titles that already name the brand ("Deploy n8n on Dokploy") skip the suffix.
	if (/\bDokploy\b/.test(title)) return title;
	const withBrand = TITLE_TEMPLATE.replace("%s", title);
	// Search results cut titles around 60 characters: long titles keep their
	// own words instead of spending the space on the brand suffix.
	return withBrand.length > 65 ? title : withBrand;
}

/** Search engines show ~160 characters; cut longer text at a word boundary. */
const clamp = (text: string, max = 160) => {
	const clean = text.replace(/\s+/g, " ").trim();
	if (clean.length <= max) return clean;
	const cut = clean.slice(0, max - 1);
	return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:–—-]+$/, "")}…`;
};

/** Canonical URL for a pathname: no query string, no trailing slash. */
const canonicalFor = (path: string) =>
	path === "/" ? SITE_URL : `${SITE_URL}${path.replace(/\/+$/, "")}`;

export function buildHead(
	page: Metadata = {},
	extra: { noindex?: boolean; path?: string } = {},
) {
	const title = resolveTitle(page.title);
	const description = clamp(page.description ?? DEFAULT_DESCRIPTION);
	const canonical =
		page.alternates?.canonical ??
		(extra.path && !extra.noindex ? canonicalFor(extra.path) : undefined);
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

	// Social tags always describe this page; the site defaults only fill gaps.
	const og = {
		...defaults.openGraph,
		title,
		description,
		url: canonical,
		...page.openGraph,
	};
	if (!page.openGraph?.images) og.images = defaults.openGraph.images;
	meta.push({ property: "og:title", content: og.title });
	meta.push({ property: "og:description", content: og.description });
	if (og.url) meta.push({ property: "og:url", content: absolute(og.url) });
	const ogImages = toArray<OpenGraphImage>(og.images);
	for (const image of ogImages) {
		const img = typeof image === "string" ? { url: image } : image;
		meta.push({ property: "og:image", content: absolute(img.url) });
		if (img.width)
			meta.push({ property: "og:image:width", content: String(img.width) });
		if (img.height)
			meta.push({ property: "og:image:height", content: String(img.height) });
		if (img.alt) meta.push({ property: "og:image:alt", content: img.alt });
	}
	meta.push({ property: "og:type", content: og.type });
	meta.push({ property: "og:site_name", content: "Dokploy" });

	const twitter = {
		card: defaults.twitter.card,
		title: og.title,
		description: og.description,
		images: ogImages.map((image) =>
			typeof image === "string" ? image : image.url,
		),
		...page.twitter,
	};
	meta.push({ name: "twitter:card", content: twitter.card });
	meta.push({ name: "twitter:title", content: twitter.title });
	meta.push({ name: "twitter:description", content: twitter.description });
	for (const image of toArray(twitter.images)) {
		meta.push({ name: "twitter:image", content: absolute(image) });
	}

	const links = canonical ? [{ rel: "canonical", href: canonical }] : [];

	return { meta, links };
}

/** Head for 404 responses: site defaults plus `noindex`, like Next's not-found. */
export const notFoundHead = () => buildHead({}, { noindex: true });
