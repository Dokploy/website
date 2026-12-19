import { CallToAction } from "@/components/CallToAction";
import { CustomerLogos } from "@/components/CustomerLogos";
import { Faqs } from "@/components/Faqs";
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/Testimonials";
import { FirstFeaturesSection } from "@/components/first-features";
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
		<div>
			<main>
				<Hero />
				<CustomerLogos />
				<FirstFeaturesSection />
				<SecondaryFeaturesSections />
				<StatsSection />
				<Testimonials />
				<Faqs />
				<CallToAction />
			</main>
		</div>
	);
}
