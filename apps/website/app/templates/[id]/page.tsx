import { Badge } from "@/components/ui/badge";
import {
	getRelatedTemplates,
	getTemplate,
	getTemplateFiles,
	getTemplateLogoUrl,
	getTemplates,
	templateToBase64,
} from "@/lib/templates";
import { ArrowLeft, BookOpen, Github, Globe } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TemplateCard } from "../components/TemplateCard";
import {
	EditorCopyButton,
	TrafficLights,
} from "../components/TemplateCodeBlock";
import { TemplateConfigTabs } from "../components/TemplateConfigTabs";
import { TemplateMarkdown } from "../components/TemplateMarkdown";

type Props = {
	params: { id: string };
};

// buttonVariants lives in a client module, so mirror its classes here
const buttonBaseClasses =
	"inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all";
const primaryButtonClasses = `${buttonBaseClasses} bg-primary text-primary-foreground hover:bg-primary/90`;
const outlineButtonClasses = `${buttonBaseClasses} border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2`;

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
	const templates = await getTemplates();
	return templates.slice(0, 30).map((template) => ({ id: template.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { id } = await params;
	const template = await getTemplate(id);

	if (!template) {
		return { title: "Template Not Found" };
	}

	const title = template.seoTitle ?? `Deploy ${template.name} on Dokploy`;
	const description =
		template.seoDescription ??
		`${template.description} Deploy ${template.name} on your own server with one click using Dokploy's open source template.`;
	const url = `https://dokploy.com/templates/${template.id}`;

	const ogUrl = new URL(
		"/api/og",
		process.env.NODE_ENV === "production"
			? "https://dokploy.com"
			: "http://localhost:3001",
	);
	ogUrl.searchParams.set("template", template.id);

	return {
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
	};
}

export default async function TemplatePage({ params }: Props) {
	const { id } = await params;
	const [template, templates, files] = await Promise.all([
		getTemplate(id),
		getTemplates(),
		getTemplateFiles(id),
	]);

	if (!template) {
		notFound();
	}

	const relatedTemplates = getRelatedTemplates(template, templates);
	const base64 = templateToBase64(files.dockerCompose, files.templateToml);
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
		<div className="relative">
			<div
				aria-hidden
				className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[560px]"
			/>
			<div className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>

				<Link
					href="/templates"
					className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
				>
					<ArrowLeft className="size-4" />
					Back to Templates
				</Link>

				<div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
					<div className="flex items-start gap-4">
						<img
							src={logoUrl}
							alt={`${template.name} logo`}
							width={64}
							height={64}
							className="size-16 shrink-0 rounded-xl border border-border bg-card object-contain p-2"
						/>
						<div>
							<div className="flex flex-wrap items-center gap-3">
								<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground">
									{template.name}
								</h1>
								<Badge variant="secondary">v{template.version}</Badge>
							</div>
							<p className="mt-3 max-w-2xl text-balance text-base text-muted-foreground">
								{template.description}
							</p>
							<div className="mt-3 flex flex-wrap gap-1.5">
								{template.tags.map((tag) => (
									<Link
										key={tag}
										href={`/templates?tag=${encodeURIComponent(tag)}`}
										className="rounded-full border border-border bg-card px-2 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-input hover:text-foreground"
									>
										{tag}
									</Link>
								))}
							</div>
						</div>
					</div>
					<a href="#deploy" className={`${primaryButtonClasses} h-10 px-6`}>
						Deploy on Dokploy
					</a>
				</div>

				<div className="mt-6 flex flex-wrap gap-4">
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

				<section id="deploy" className="mt-16 scroll-mt-24">
					<h2 className="text-balance text-2xl font-semibold tracking-[-0.035em] text-foreground">
						Deploy {template.name} on Dokploy
					</h2>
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
							<strong>Create</strong> — Dokploy configures domains, environment
							variables, and volumes for you.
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

				<section className="mt-16">
					<h2 className="text-balance text-2xl font-semibold tracking-[-0.035em] text-foreground">
						Configuration
					</h2>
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
					<section className="mt-16">
						<h2 className="text-balance text-2xl font-semibold tracking-[-0.035em] text-foreground">
							Instructions
						</h2>
						<div className="mt-4">
							<TemplateMarkdown content={files.instructions} />
						</div>
					</section>
				)}

				{relatedTemplates.length > 0 && (
					<section className="mt-16">
						<h2 className="text-balance text-2xl font-semibold tracking-[-0.035em] text-foreground">
							Related Templates
						</h2>
						<div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{relatedTemplates.map((related) => (
								<TemplateCard key={related.id} template={related} />
							))}
						</div>
					</section>
				)}

				<section className="mt-16 flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-6 sm:p-8">
					<h2 className="text-balance text-xl font-semibold tracking-[-0.03em] text-foreground">
						Self-host {template.name} in minutes
					</h2>
					<p className="text-muted-foreground">
						Dokploy is a free, open source deployment platform. Deploy{" "}
						{template.name} and {templates.length - 1}+ other templates on your
						own infrastructure with a single click.
					</p>
					<div className="mt-2 flex flex-wrap gap-3">
						<a
							href="https://docs.dokploy.com/docs/core/installation"
							target="_blank"
							rel="noopener noreferrer"
							className={`${primaryButtonClasses} h-10 px-4 py-2`}
						>
							Get Started
						</a>
						<Link href="/templates" className={outlineButtonClasses}>
							Browse All Templates
						</Link>
					</div>
				</section>
			</div>
		</div>
	);
}
