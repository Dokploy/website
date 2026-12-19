// Data loaders for the blog and templates routes. They always run on the
// server (directly during SSR, over RPC on client-side navigation), so the
// Ghost API key never reaches the browser and remote fetches are cached in
// one place.
import { createServerFn } from "@tanstack/react-start";
import { type Post, getPost, getPosts, getPostsByTag, getTags } from "./ghost";
import {
	getRelatedTemplates,
	getTemplate,
	getTemplateFiles,
	getTemplates,
	templateToBase64,
} from "./templates";

/** A post without its HTML body, plus its dates formatted on the server. */
export type PostSummary = Omit<Post, "html"> & {
	/** e.g. "Jun 10, 2025" */
	dateShort: string;
	/** e.g. "June 10, 2025" */
	dateLong: string;
};

// Dates are formatted on the server (in the server's time zone, like the
// Next.js server components did) so SSR and hydration always agree.
const formatDate = (iso: string, month: "short" | "long") =>
	new Date(iso).toLocaleDateString("en", {
		year: "numeric",
		month,
		day: "numeric",
	});

function summarize({ html: _html, ...post }: Post): PostSummary {
	return {
		...post,
		dateShort: formatDate(post.published_at, "short"),
		dateLong: formatDate(post.published_at, "long"),
	};
}

export const fetchBlogIndex = createServerFn({ method: "GET" }).handler(
	async () => {
		const [posts, tags] = await Promise.all([getPosts(), getTags()]);
		return {
			posts: posts.map(summarize),
			tags: tags as { id: string; name: string; slug: string }[],
		};
	},
);

export const fetchBlogPost = createServerFn({ method: "GET" })
	.validator((slug: string) => slug)
	.handler(async ({ data: slug }) => {
		const [post, allPosts] = await Promise.all([getPost(slug), getPosts()]);
		if (!post) return null;
		const { postHtmlToMarkdown } = await import("./blog-markdown");
		return {
			post: summarize(post),
			markdown: postHtmlToMarkdown(post.html),
			relatedPosts: allPosts
				.filter((p) => p.id !== post.id)
				.slice(0, 3)
				.map(summarize),
		};
	});

export const fetchPostsByTag = createServerFn({ method: "GET" })
	.validator((tag: string) => tag)
	.handler(async ({ data: tag }) => {
		const posts = await getPostsByTag(tag);
		return posts.map(summarize);
	});

export const fetchTemplates = createServerFn({ method: "GET" }).handler(() =>
	getTemplates(),
);

export const fetchTemplate = createServerFn({ method: "GET" })
	.validator((id: string) => id)
	.handler(async ({ data: id }) => {
		const [template, templates, files] = await Promise.all([
			getTemplate(id),
			getTemplates(),
			getTemplateFiles(id),
		]);
		if (!template) return null;
		return {
			template,
			files,
			templatesCount: templates.length,
			relatedTemplates: getRelatedTemplates(template, templates),
			base64: templateToBase64(files.dockerCompose, files.templateToml),
		};
	});
