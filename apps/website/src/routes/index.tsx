import { CallToAction } from "@/components/CallToAction";
import { CustomerLogos } from "@/components/CustomerLogos";
import { Faqs } from "@/components/Faqs";
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/Testimonials";
import { FirstFeaturesSection } from "@/components/first-features";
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
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

const metadata: Metadata = {
	title: {
		absolute: "Dokploy - Deploy your applications with ease",
	},
	description:
		"Open-source self-hostable Platform as a Service (PaaS) that simplifies the deployment and management of applications and databases",
};

export const Route = createFileRoute("/")({
	head: () => buildHead(metadata),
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
				<Testimonials index="11" />
				<Faqs />
				<CallToAction />
			</main>
		</div>
	);
}
