import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { CheckColumns } from "@/components/page/CheckColumns";
import { FaqSection } from "@/components/page/FaqSection";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { InstallLine } from "@/components/page/InstallCommand";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { Split } from "@/components/page/Split";
import { SpecTable } from "@/components/page/Tables";
import type { LucideIcon } from "lucide-react";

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
		<>
			<PageHero
				title={data.hero.title}
				description={data.hero.description}
				actions={
					<>
						<Action href="https://app.dokploy.com/register">Get Started</Action>
						<Action href="/contact" variant="outline">
							Contact Sales
						</Action>
					</>
				}
			>
				<InstallLine label="Deploy with one command" />
			</PageHero>
			<Section
				title={data.features.heading}
				description={data.features.description}
			>
				<FeatureGrid cards items={data.features.items} />
			</Section>
			<Section
				center
				title={data.comparison.heading}
				description={data.comparison.description}
			>
				<CheckColumns
					items={[
						{
							title: data.comparison.without.title,
							points: data.comparison.without.items,
							warn: true,
						},
						{
							title: data.comparison.withDokploy.title,
							points: data.comparison.withDokploy.items,
							highlight: true,
						},
					]}
				/>
			</Section>
			<Section
				title={data.workflow.heading}
				description={data.workflow.description}
			>
				<FeatureGrid
					numbered
					columns={4}
					items={data.workflow.steps.map(({ flow, ...step }) => ({
						...step,
						note: flow,
					}))}
				/>
			</Section>
			<Split
				title={data.builtFor.heading}
				description={data.builtFor.paragraphs.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
				image={{
					src: "/images/dokploy-environments.webp",
					alt: data.builtFor.screenshotAlt,
				}}
			/>
			<Section title="Platform details at a glance">
				<SpecTable
					columns={["Area", "What Dokploy supports"]}
					rows={data.detailRows.map((row) => [row.area, row.support])}
				/>
			</Section>
			<FaqSection title={data.faqs.heading} items={data.faqs.items} />
			<CallToAction />
		</>
	);
}
