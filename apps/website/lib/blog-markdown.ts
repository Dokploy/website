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

// Some posts have code pasted as paragraphs: <p>```lang</p><p><code>…</code></p>…<p>```</p>.
// Turn those runs into a real <pre><code> block so they render as code.
const fixPastedCodeFences = (html: string) =>
	html.replace(
		/<p>```([\w-]*)<\/p>([\s\S]*?)<p>```<\/p>/g,
		(_, lang: string, body: string) => {
			const lines = [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) =>
				m[1]
					.replace(/<\/?code>/g, "")
					.replace(/<br\s*\/?>/g, "\n")
					.replace(/&nbsp;/g, " "),
			);
			return `<pre><code class="language-${lang || "text"}">${lines.join("\n")}</code></pre>`;
		},
	);

export function postHtmlToMarkdown(html: string): string {
	const turndownService = new TurndownService({
		headingStyle: "atx",
		codeBlockStyle: "fenced",
	});
	const gfm = turndownPluginGfm.gfm;
	const tables = turndownPluginGfm.tables;
	const strikethrough = turndownPluginGfm.strikethrough;
	turndownService.use([tables, strikethrough, gfm]);

	return turndownService.turndown(fixPastedCodeFences(cleanHtml(html)));
}
