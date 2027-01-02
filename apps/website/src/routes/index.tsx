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
		<div className="relative overflow-x-clip">
			<main>
				<Hero />
				<CustomerLogos />
				<BuildDeploySection />
				<AgentsSection />
				<IntegrationsSection />
				<TemplatesSection />
				<SecuritySection />
				<MonitorSection />
				<FirstFeaturesSection />
				<SecondaryFeaturesSections />
				<StatsSection />
				<CostCalculator />
				<Faqs />
				<CallToAction />
			</main>
		</div>
	);
}
