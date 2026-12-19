// Server-only: converts a Ghost post's HTML into the markdown that the blog
// post page renders with react-markdown.
import TurndownService from "turndown";
// @ts-ignore
import * as turndownPluginGfm from "turndown-plugin-gfm";

const cleanHtml = (html: string) =>
	html
		.replace(
			/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi,
			"",
		)
		.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
		.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
		.replace(/<meta[^>]*>/gi, "")
		.replace(/<link[^>]*>/gi, "");

export function postHtmlToMarkdown(html: string): string {
	const turndownService = new TurndownService({
		headingStyle: "atx",
		codeBlockStyle: "fenced",
	});
	const gfm = turndownPluginGfm.gfm;
	const tables = turndownPluginGfm.tables;
	const strikethrough = turndownPluginGfm.strikethrough;
	turndownService.use([tables, strikethrough, gfm]);

	return turndownService.turndown(cleanHtml(html));
}
