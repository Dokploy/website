import { CallToAction } from "@/components/CallToAction";
import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Image from "@/components/ui/image";
import Link from "@/components/ui/link";
import { AlertTriangle, CheckCircle2, type LucideIcon } from "lucide-react";

export interface IndustryFeature {
	icon: LucideIcon;
	title: string;
	description: string;
}

export interface IndustryStep {
	title: string;
	description: string;
	flow: string;
}

export interface IndustryPageData {
	hero: {
		title: string;
		description: string;
	};
	features: {
		heading: string;
		description: string;
		items: IndustryFeature[];
	};
	comparison: {
		heading: string;
		description: string;
		without: { title: string; items: string[] };
		withDokploy: { title: string; items: string[] };
	};
	workflow: {
		heading: string;
		description: string;
		steps: IndustryStep[];
	};
	builtFor: {
		heading: string;
		paragraphs: string[];
		screenshotAlt: string;
	};
	detailRows: { area: string; support: string }[];
	faqs: {
		heading: string;
		items: { question: string; answer: string }[];
	};
}

export function IndustryPage({ data }: { data: IndustryPageData }) {
	return (
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative z-10">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
							{data.hero.title}
						</h1>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							{data.hero.description}
						</p>
						<div className="mt-10 flex flex-wrap items-center justify-center gap-4">
							<Button size="lg" asChild>
								<Link
									href="https://app.dokploy.com/register"
									target="_blank"
									rel="noopener noreferrer"
								>
									Get Started
								</Link>
							</Button>
							<Button size="lg" variant="outline" asChild>
								<Link href="/contact">Contact Sales</Link>
							</Button>
						</div>
						<p className="mt-6 text-sm text-muted-foreground">
							Deploy with one command
						</p>
					</div>
				</Container>
			</section>

			{/* Core features */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							{data.features.heading}
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							{data.features.description}
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{data.features.items.map((feature) => (
							<div
								key={feature.title}
								className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
									<feature.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{feature.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{feature.description}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Comparison */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							{data.comparison.heading}
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							{data.comparison.description}
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-2">
						<div className="rounded-xl border border-border bg-card p-8">
							<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
								{data.comparison.without.title}
							</h3>
							<ul className="mt-6 space-y-4">
								{data.comparison.without.items.map((item) => (
									<li key={item} className="flex items-start gap-3">
										<AlertTriangle className="mt-0.5 size-4 flex-shrink-0 text-amber-500/80" />
										<span className="text-sm text-muted-foreground">
											{item}
										</span>
									</li>
								))}
							</ul>
						</div>
						<div className="rounded-xl border border-foreground/30 bg-card p-8">
							<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
								{data.comparison.withDokploy.title}
							</h3>
							<ul className="mt-6 space-y-4">
								{data.comparison.withDokploy.items.map((item) => (
									<li key={item} className="flex items-start gap-3">
										<CheckCircle2 className="mt-0.5 size-4 flex-shrink-0 text-emerald-500" />
										<span className="text-sm text-muted-foreground">
											{item}
										</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</Container>
			</section>

			{/* Workflow steps */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							{data.workflow.heading}
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							{data.workflow.description}
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
						{data.workflow.steps.map((step, index) => (
							<div
								key={step.title}
								className="flex flex-col bg-background p-6 transition-colors hover:bg-card"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border font-mono text-xs tabular-nums text-muted-foreground">
									{index + 1}
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{step.title}
								</h3>
								<p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
									{step.description}
								</p>
								<p className="mt-4 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
									{step.flow}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Built for + screenshot */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto flex max-w-6xl flex-col gap-12 md:flex-row md:items-center">
						<div className="flex-1">
							<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
								{data.builtFor.heading}
							</h2>
							{data.builtFor.paragraphs.map((paragraph) => (
								<p
									key={paragraph}
									className="mt-5 leading-relaxed text-muted-foreground"
								>
									{paragraph}
								</p>
							))}
						</div>
						<div className="flex-1">
							<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
								<Image
									src="/images/dokploy-environments.webp"
									alt={data.builtFor.screenshotAlt}
									fill
									className="object-cover object-top"
									sizes="(max-width: 768px) 100vw, 50vw"
								/>
							</div>
						</div>
					</div>
				</Container>
			</section>

			{/* Platform details */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Platform details at a glance
						</h2>
					</div>
					<div className="mx-auto mt-12 max-w-4xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Area</th>
									<th className="px-4 py-3 text-left font-medium">
										What Dokploy supports
									</th>
								</tr>
							</thead>
							<tbody>
								{data.detailRows.map((row) => (
									<tr key={row.area} className="border-t border-border">
										<td className="px-4 py-3 text-sm font-medium text-foreground">
											{row.area}
										</td>
										<td className="px-4 py-3 text-sm text-muted-foreground">
											{row.support}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</Container>
			</section>

			{/* FAQs */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							{data.faqs.heading}
						</h2>
					</div>
					<Accordion
						type="single"
						collapsible
						className="mx-auto mt-12 w-full max-w-3xl"
					>
						{data.faqs.items.map((faq, index) => (
							<AccordionItem value={`faq-${index}`} key={faq.question}>
								<AccordionTrigger className="text-left text-foreground">
									{faq.question}
								</AccordionTrigger>
								<AccordionContent>
									<p>{faq.answer}</p>
								</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</Container>
			</section>

			{/* Final CTA */}
			<CallToAction />
		</div>
	);
}
