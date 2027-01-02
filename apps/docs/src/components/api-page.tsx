import { readySync } from "@/lib/preload-page";
import { createIsomorphicFn, createServerFn } from "@tanstack/react-start";
import type { Document } from "fumadocs-openapi";
import { createOpenAPIPage } from "fumadocs-openapi/ui";

/**
 * The OpenAPI schema is ~1.8MB, so it is not embedded into every API page's
 * loader data. It is loaded once (server: from disk, client: one request per
 * browser session) and cached.
 */
const getDocument = createServerFn({ method: "GET" })
	.validator((id: string) => id)
	.handler(async ({ data: id }) => {
		const { openapi } = await import("@/lib/openapi");
		const schema = await openapi.getSchema(id);
		// serialized as JSON, the document is plain data
		return JSON.stringify(schema.bundled);
	});

const cache = new Map<string, Promise<Document>>();

const loadDocument = createIsomorphicFn()
	.server(async (id: string): Promise<Document> => {
		const { openapi } = await import("@/lib/openapi");
		return (await openapi.getSchema(id)).bundled;
	})
	.client((id: string): Promise<Document> => {
		let promise = cache.get(id);
		if (!promise) {
			promise = readySync(
				getDocument({ data: id }).then((text) => JSON.parse(text) as Document),
			);
			promise.catch(() => cache.delete(id));
			cache.set(id, promise);
		}
		return promise;
	});

export const preloadDocument = () => loadDocument("./public/openapi.json");

export const OpenAPIPage = createOpenAPIPage({ loadDocument });
