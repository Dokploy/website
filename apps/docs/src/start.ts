import { redirect } from "@tanstack/react-router";
import {
	createCsrfMiddleware,
	createMiddleware,
	createStart,
} from "@tanstack/react-start";

/**
 * Redirects previously configured in `next.config.mjs` (all permanent → 308).
 */
function getRedirect(pathname: string): string | undefined {
	const path =
		pathname.length > 1 && pathname.endsWith("/")
			? pathname.slice(0, -1)
			: pathname;

	if (path === "/") return "/docs/core";
	if (path === "/docs/cli/enviroment") return "/docs/cli/environment";
	if (path === "/docs/core/Docker") return "/docs/core/docker";
	// old per-tag API pages (`/docs/api/reference-sshKey`) → regenerated pages (`/docs/api/sshkey`)
	if (path.startsWith("/docs/api/reference-"))
		return `/docs/api/${path.slice("/docs/api/reference-".length).toLowerCase()}`;
	if (path === "/docs/templates") return "https://dokploy.com/templates";
	if (path.startsWith("/docs/templates/"))
		return `https://dokploy.com/templates/${path.slice("/docs/templates/".length)}`;
}

const redirectMiddleware = createMiddleware().server(({ next, request }) => {
	const url = new URL(request.url);
	let target = getRedirect(url.pathname);
	// like Next.js: `/docs/core/` → `/docs/core` (308)
	if (!target && url.pathname.length > 1 && url.pathname.endsWith("/"))
		target = url.pathname.replace(/\/+$/, "") || "/";

	if (target) {
		// relative Location for same-site targets, so a proxy in front never
		// turns it into an http:// or internal-host URL
		throw redirect({ href: target + url.search, statusCode: 308 });
	}

	return next();
});

const COMPRESSIBLE =
	/^(text\/|application\/(json|xml|javascript|x-ndjson|x-tss))/;

/**
 * gzip dynamic responses (SSR, server routes, server functions), like Next.js `compress: true`.
 * Static assets and prerendered pages are pre-compressed by Nitro (`compressPublicAssets`).
 */
const compressionMiddleware = createMiddleware().server(
	async ({ next, request }) => {
		const result = await next();
		const response = result?.response;
		if (!(response instanceof Response)) return result;
		const type = response.headers.get("content-type") ?? "";

		if (
			!response.body ||
			response.headers.has("content-encoding") ||
			!COMPRESSIBLE.test(type) ||
			!/\bgzip\b/.test(request.headers.get("accept-encoding") ?? "")
		)
			return result;

		const headers = new Headers(response.headers);
		headers.set("content-encoding", "gzip");
		headers.delete("content-length");
		headers.append("vary", "Accept-Encoding");

		return new Response(
			response.body.pipeThrough(new CompressionStream("gzip")),
			{ status: response.status, statusText: response.statusText, headers },
		);
	},
);

/**
 * Server functions (page and API-reference loaders) are same-origin RPC
 * endpoints: reject cross-site calls to them. Pages and assets are unaffected.
 */
const csrfMiddleware = createCsrfMiddleware({
	filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
	requestMiddleware: [
		csrfMiddleware,
		redirectMiddleware,
		compressionMiddleware,
	],
}));
