import { docs } from "@/lib/collections";
import { docsRoute } from "@/lib/shared";
import { type InferPageType, loader } from "fumadocs-core/source";
import { lucideIconsPlugin } from "fumadocs-core/source/plugins/lucide-icons";

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader(docs.toFumadocsSource(), {
	baseUrl: docsRoute,
	plugins: [lucideIconsPlugin()],
});

export type DocsPage = InferPageType<typeof source>;

export async function getLLMText(page: DocsPage) {
	const processed = await page.data.getText("processed");

	return `# ${page.data.title}

${processed}`;
}
