import { SearchAndFilter } from "@/components/blog/SearchAndFilter";
import { BoundedGrid, EmptyGrid } from "@/components/page/BoundedGrid";
import { PageShell } from "@/components/page/Frame";
import { SectionHeader } from "@/components/page/Section";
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
		<PageShell>
			<SectionHeader
				heading="h1"
				label="Templates"
				title="Open Source Templates"
				description={`${templates.length}+ pre-configured open source templates you can deploy on Dokploy with a single click.`}
			/>
			<SearchAndFilter
				tags={topTags.map((tag) => ({ id: tag, name: tag, slug: tag }))}
				initialSearch={search}
				initialTag={selectedTag}
				searchPlaceholder="Search templates..."
				allTagsText="All Tags"
			/>
			{filteredTemplates.length === 0 ? (
				<EmptyGrid>
					{search || selectedTag
						? "No templates found matching your criteria"
						: "No templates available"}
				</EmptyGrid>
			) : (
				<BoundedGrid key={`${search}-${selectedTag}`} noun="templates">
					{filteredTemplates.map((template) => (
						<TemplateCard key={template.id} template={template} />
					))}
				</BoundedGrid>
			)}
		</PageShell>
	);
}
