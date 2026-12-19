import { NotFound } from "@/components/NotFound";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// Query strings are plain `key=value` pairs (all values are strings), the same
// as URLSearchParams / Next.js searchParams, instead of the JSON encoding
// TanStack Router uses by default.
function parseSearch(searchStr: string): Record<string, unknown> {
	return Object.fromEntries(new URLSearchParams(searchStr));
}

function stringifySearch(search: Record<string, unknown>): string {
	const params = new URLSearchParams();
	for (const [key, value] of Object.entries(search)) {
		if (value !== undefined && value !== null) params.set(key, String(value));
	}
	const str = params.toString();
	return str ? `?${str}` : "";
}

export function getRouter() {
	return createRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultNotFoundComponent: NotFound,
		parseSearch,
		stringifySearch,
	});
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
