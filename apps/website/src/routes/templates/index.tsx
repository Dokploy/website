import { SearchAndFilter } from "@/components/blog/SearchAndFilter";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { type Metadata, buildHead } from "@/lib/seo";
import { fetchTemplates } from "@/lib/server-fns";
import { getTopTags } from "@/lib/templates";
import { createFileRoute } from "@tanstack/react-router";

const metadata: Metadata = {
	title: "Dokploy Templates: 700+ Open Source Apps",
	description:
		"Browse 700+ open source Docker templates and one-click self-hosted apps to deploy with Dokploy – databases, CMS, analytics, AI tools and more.",
	alternates: {
		canonical: "https://dokploy.com/templates",
	},
	openGraph: {
		title: "Dokploy Templates: 700+ Open Source Apps",
		description:
			"Browse 700+ open source Docker templates and one-click self-hosted apps to deploy with Dokploy – databases, CMS, analytics, AI tools and more.",
		type: "website",
		url: "https://dokploy.com/templates",
	},
};

export const Route = createFileRoute("/templates/")({
	validateSearch: (search: Record<string, unknown>) => ({
		search: typeof search.search === "string" ? search.search : undefined,
		tag: typeof search.tag === "string" ? search.tag : undefined,
	}),
	loader: () => fetchTemplates(),
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: TemplatesPage,
});

function TemplatesPage() {
	const templates = Route.useLoaderData();
	const topTags = getTopTags(templates);
	const { search = "", tag: selectedTag = "" } = Route.useSearch();

	const filteredTemplates = templates.filter((template) => {
		const matchesSearch =
			search === "" ||
			template.name.toLowerCase().includes(search.toLowerCase()) ||
			template.description.toLowerCase().includes(search.toLowerCase());

		const matchesTag =
			selectedTag === "" || template.tags.includes(selectedTag);

		return matchesSearch && matchesTag;
	});

	return (
		<div className="relative">
			<div
				aria-hidden
				className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[560px]"
			/>
			<div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
				<div className="mb-10">
					<p className="app-label mb-3">TEMPLATES</p>
					<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
						Open Source Templates
					</h1>
					<p className="mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
						{templates.length}+ pre-configured open source templates you can
						deploy on Dokploy with a single click.
					</p>
				</div>

				<SearchAndFilter
					tags={topTags.map((tag) => ({ id: tag, name: tag, slug: tag }))}
					initialSearch={search}
					initialTag={selectedTag}
					searchPlaceholder="Search templates..."
					allTagsText="All Tags"
				/>

				{filteredTemplates.length === 0 ? (
					<div className="flex min-h-[20vh] items-center justify-center rounded-xl border border-dashed border-border py-12 text-center">
						<p className="text-sm text-muted-foreground">
							{search || selectedTag
								? "No templates found matching your criteria"
								: "No templates available"}
						</p>
					</div>
				) : (
					<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{filteredTemplates.map((template) => (
							<TemplateCard key={template.id} template={template} />
						))}
					</div>
				)}
			</div>
		</div>
	);
}
