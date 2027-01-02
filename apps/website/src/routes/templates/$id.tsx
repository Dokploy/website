import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { Columns } from "@/components/page/Columns";
import { CellGrid } from "@/components/page/FeatureGrid";
import { INSET, PageShell } from "@/components/page/Frame";
import { H2, Section } from "@/components/page/Section";
import { TemplateCard } from "@/components/templates/TemplateCard";
import {
	EditorCopyButton,
	TrafficLights,
} from "@/components/templates/TemplateCodeBlock";
import { TemplateConfigTabs } from "@/components/templates/TemplateConfigTabs";
import { TemplateLogo } from "@/components/templates/TemplateLogo";
import { TemplateMarkdown } from "@/components/templates/TemplateMarkdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { SITE_URL, buildHead, notFoundHead } from "@/lib/seo";
import { fetchTemplate } from "@/lib/server-fns";
import { getTemplateLogoUrl } from "@/lib/templates";
import { cn } from "@/lib/utils";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Github, Globe } from "lucide-react";

const BLOCK_TITLE =
	"text-balance text-2xl font-medium tracking-[-0.035em] text-foreground";

export const Route = createFileRoute("/templates/$id")({
	loader: async ({ params }) => {
		const data = await fetchTemplate({ data: params.id });
		if (!data) throw notFound();
		return data;
	},
	head: ({ loaderData }) => {
		if (!loaderData) return notFoundHead();
		const { template } = loaderData;

		// Versioned templates (odoo_17, odoo_18) share a name: add the version.
		const version = /_(\d+)$/.exec(template.id)?.[1];
		const name =
			version && !template.name.includes(version)
				? `${template.name} ${version}`
				: template.name;
		const title = template.seoTitle ?? `Deploy ${name} on Dokploy`;
		const description =
			template.seoDescription ??
			`${template.description} Deploy ${name} on your own server with one click using Dokploy's open source template.`;
		const url = `https://dokploy.com/templates/${template.id}`;

		const ogUrl = new URL(
			"/api/og",
			import.meta.env.PROD ? SITE_URL : "http://localhost:3001",
		);
		ogUrl.searchParams.set("template", template.id);

		return buildHead({
			title,
			description,
			alternates: {
				canonical: url,
			},
			openGraph: {
				title,
				description,
				type: "website",
				url,
				images: [
					{
						url: ogUrl.toString(),
						width: 1200,
						height: 630,
						alt: title,
					},
				],
			},
			twitter: {
				card: "summary_large_image",
				title,
				description,
				images: [ogUrl.toString()],
			},
		});
	},
	component: TemplatePage,
});

function TemplatePage() {
	const { template, files, templatesCount, relatedTemplates, base64 } =
		Route.useLoaderData();
	const logoUrl = getTemplateLogoUrl(template);

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "SoftwareApplication",
		name: template.name,
		description: template.description,
		applicationCategory: "DeveloperApplication",
		operatingSystem: "Docker",
		url: `https://dokploy.com/templates/${template.id}`,
		image: logoUrl,
		softwareVersion: template.version,
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "USD",
		},
	};

	return (
		<>
			<PageShell>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
				<Columns
					wide
					asideClassName="items-start text-left"
					aside={
						<>
							<Link
								href="/templates"
								className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
							>
								<ArrowLeft className="size-4" />
								Back to Templates
							</Link>
							<TemplateLogo template={template} large />
							<h1 className={cn(H2, "break-words")}>{template.name}</h1>
							<p className="text-pretty text-base leading-relaxed text-muted-foreground">
								{template.description}
							</p>
							<div className="flex flex-wrap gap-1.5">
								<Badge variant="secondary">v{template.version}</Badge>
								{template.tags.map((tag) => (
									<Link
										key={tag}
										href={`/templates?tag=${encodeURIComponent(tag)}`}
										className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground transition-colors hover:border-input hover:text-foreground"
									>
										{tag}
									</Link>
								))}
							</div>
							<Button asChild size="lg" className="mt-2">
								<a href="#deploy">Deploy on Dokploy</a>
							</Button>
							<div className="flex flex-wrap gap-x-5 gap-y-2">
								{template.links.website && (
									<a
										href={template.links.website}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
									>
										<Globe className="h-4 w-4" /> Website
									</a>
								)}
								{template.links.github && (
									<a
										href={template.links.github}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
									>
										<Github className="h-4 w-4" /> GitHub
									</a>
								)}
								{template.links.docs && (
									<a
										href={template.links.docs}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
									>
										<BookOpen className="h-4 w-4" /> Documentation
									</a>
								)}
							</div>
						</>
					}
				>
					<div className="flex flex-col gap-14">
						<section id="deploy" className="scroll-mt-24">
							<h2 className={BLOCK_TITLE}>Deploy {template.name} on Dokploy</h2>
							<ol className="mt-4 list-decimal space-y-2 pl-6 text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground">
								<li>
									<a
										href="https://docs.dokploy.com/docs/core/installation"
										target="_blank"
										rel="noopener noreferrer"
										className="text-foreground underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:decoration-foreground"
									>
										Install Dokploy
									</a>{" "}
									on your server if you haven't already.
								</li>
								<li>
									In your Dokploy panel, open a project and click{" "}
									<strong>Create Service → Template</strong>.
								</li>
								<li>
									Search for <strong>{template.name}</strong> and click{" "}
									<strong>Create</strong> — Dokploy configures domains,
									environment variables, and volumes for you.
								</li>
							</ol>
							<p className="mt-4 text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground">
								Alternatively, create a <strong>Compose</strong> service, go to{" "}
								<strong>Advanced → Import from Base64</strong>, and paste this
								payload:
							</p>
							<div className="mt-3 overflow-hidden rounded-xl border border-border bg-card">
								<div className="flex h-10 items-center gap-3 border-b border-border px-4">
									<TrafficLights />
									<span className="font-mono text-xs text-muted-foreground">
										base64
									</span>
									<div className="ml-auto">
										<EditorCopyButton text={base64} />
									</div>
								</div>
								<pre className="max-h-40 overflow-auto whitespace-pre-wrap break-all p-4 font-mono text-xs text-muted-foreground">
									{base64}
								</pre>
							</div>
						</section>

						<section>
							<h2 className={BLOCK_TITLE}>Configuration</h2>
							<p className="mt-2 text-muted-foreground">
								{template.newConfig
									? `The exact ${template.name} Docker Compose and template configuration this template deploys.`
									: "The exact Docker Compose and template configuration this template deploys."}
							</p>
							<TemplateConfigTabs
								dockerCompose={files.dockerCompose}
								templateToml={files.templateToml}
							/>
						</section>

						{files.instructions && (
							<section>
								<h2 className={BLOCK_TITLE}>Instructions</h2>
								<div className="mt-4">
									<TemplateMarkdown content={files.instructions} />
								</div>
							</section>
						)}
					</div>
				</Columns>
			</PageShell>

			{relatedTemplates.length > 0 && (
				<Section>
					<h2 className={cn(BLOCK_TITLE, "pb-6 pt-10 sm:pt-12", INSET)}>
						Related Templates
					</h2>
					<CellGrid fill>
						{relatedTemplates.map((related) => (
							<TemplateCard key={related.id} template={related} />
						))}
					</CellGrid>
				</Section>
			)}

			<CallToAction
				title={`Self-host ${template.name} in minutes`}
				description={`Dokploy is a free, open source deployment platform. Deploy ${template.name} and ${templatesCount - 1}+ other templates on your own infrastructure with a single click.`}
				actions={
					<>
						<Action href="https://docs.dokploy.com/docs/core/installation">
							Get Started
						</Action>
						<Action href="/templates" variant="outline">
							Browse All Templates
						</Action>
					</>
				}
			/>
		</>
	);
}
