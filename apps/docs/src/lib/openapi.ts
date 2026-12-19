import type { Document } from "fumadocs-openapi";
import { createOpenAPI } from "fumadocs-openapi/server";
// bundled into the server build, so the production server doesn't depend on the working directory
import spec from "../../public/openapi.json?raw";

// note: server-side API
export const openapi = createOpenAPI({
	// the ID must match `document` in the generated MDX files (see generate-docs.mjs)
	input: {
		"./public/openapi.json": () => JSON.parse(spec) as Document,
	},
	// the schema is large: API pages load it through `loadDocument` (see components/api-page.tsx)
	// instead of embedding it into the loader data of every page
	includeDocument: false,
});
