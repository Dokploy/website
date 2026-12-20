import { CallToAction } from "@/components/CallToAction";
import { CustomerLogos } from "@/components/CustomerLogos";
import { Faqs } from "@/components/Faqs";
import { Hero } from "@/components/Hero";
import { FirstFeaturesSection } from "@/components/first-features";
import { CostCalculator } from "@/components/landing/CostCalculator";
import {
	AgentsSection,
	BuildDeploySection,
	IntegrationsSection,
	MonitorSection,
	SandboxesSection,
	SecuritySection,
	TemplatesSection,
} from "@/components/landing/sections";
import { SecondaryFeaturesSections } from "@/components/secondary-features";
import { StatsSection } from "@/components/stats";
import { type Metadata, SITE_URL, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

const metadata: Metadata = {
	title: {
		absolute: "Dokploy - Deploy your applications with ease",
	},
	description:
		"Open-source self-hostable Platform as a Service (PaaS) that simplifies the deployment and management of applications and databases",
};

// Organization + WebSite structured data, so search engines can show the
// logo and link the official profiles to the brand.
const jsonLd = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Organization",
			"@id": `${SITE_URL}/#organization`,
			name: "Dokploy",
			url: SITE_URL,
			logo: `${SITE_URL}/icon.svg`,
			sameAs: [
				"https://github.com/dokploy/dokploy",
				"https://x.com/getdokploy",
				"https://discord.gg/2tBnJ3jDJc",
			],
		},
		{
			"@type": "WebSite",
			"@id": `${SITE_URL}/#website`,
			name: "Dokploy",
			url: SITE_URL,
			publisher: { "@id": `${SITE_URL}/#organization` },
		},
		{
			"@type": "SoftwareApplication",
			name: "Dokploy",
			url: SITE_URL,
			applicationCategory: "DeveloperApplication",
			operatingSystem: "Linux",
			description: metadata.description,
			offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
			publisher: { "@id": `${SITE_URL}/#organization` },
		},
	],
};

export const Route = createFileRoute("/")({
	head: ({ match }) => ({
		...buildHead(metadata, { path: match.pathname }),
		scripts: [
			{ type: "application/ld+json", children: JSON.stringify(jsonLd) },
		],
	}),
	component: Home,
});

function Home() {
	return (
		<div className="relative overflow-hidden">
			<div
				aria-hidden
				className="pointer-events-none absolute inset-y-0 left-1/2 z-[3] hidden w-[1264px] -translate-x-1/2 border-x border-dashed border-[#1a1a1a] xl:block"
			/>
			<main>
				<Hero />
				<CustomerLogos />
				<BuildDeploySection />
				<AgentsSection index="02" />
				<SandboxesSection index="03" />
				<IntegrationsSection index="04" />
				<TemplatesSection index="05" />
				<SecuritySection index="06" />
				<MonitorSection index="07" />
				<FirstFeaturesSection />
				<SecondaryFeaturesSections />
				<StatsSection />
				<CostCalculator index="11" />
				<Faqs />
				<CallToAction />
			</main>
		</div>
	);
}
