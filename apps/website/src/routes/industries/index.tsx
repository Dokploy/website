import { CallToAction } from "@/components/CallToAction";
import { CustomerLogos } from "@/components/CustomerLogos";
import { Action } from "@/components/page/Action";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	Briefcase,
	Building2,
	Factory,
	FlaskConical,
	GraduationCap,
	HeartPulse,
	Landmark,
} from "lucide-react";

const metadata: Metadata = {
	title: "Industries: Deployment Solutions by Sector",
	description:
		"See how teams in finance, healthcare, government, manufacturing, pharmaceuticals, higher education, and agencies use Dokploy to deploy applications in environments they control.",
	alternates: {
		canonical: "https://dokploy.com/industries",
	},
};

export const Route = createFileRoute("/industries/")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: IndustriesPage,
});

const industries = [
	{
		icon: Landmark,
		title: "Finance & Banking",
		description:
			"Deploy internal banking tools, fintech services, and customer-facing apps with governed access, audit logs, and private infrastructure.",
		href: "/industries/finance-banking",
	},
	{
		icon: Briefcase,
		title: "Agencies",
		description:
			"Launch client websites, SaaS products, and campaign apps from one repeatable platform with previews, domains, and whitelabeling.",
		href: "/industries/agencies",
	},
	{
		icon: HeartPulse,
		title: "Healthcare",
		description:
			"Release patient portals, clinical tools, and internal apps in private environments your IT teams can govern and monitor.",
		href: "/industries/healthcare",
	},
	{
		icon: Building2,
		title: "Government",
		description:
			"Deploy citizen services, case management systems, and department tools in self-hosted environments your agency controls, with Enterprise audit logs.",
		href: "/industries/government",
	},
	{
		icon: Factory,
		title: "Manufacturing",
		description:
			"Ship plant-floor apps, integrations, and dashboards through controlled environments mapped to sites, lines, and regions.",
		href: "/industries/manufacturing",
	},
	{
		icon: FlaskConical,
		title: "Pharmaceuticals",
		description:
			"Deploy research tools, lab applications, and quality systems with review workflows, rollback options, and enterprise governance.",
		href: "/industries/pharmaceuticals",
	},
	{
		icon: GraduationCap,
		title: "Higher Education",
		description:
			"Give students a safe sandbox to deploy coursework apps, course projects, and teaching tools that IT teams can manage centrally.",
		href: "/industries/higher-education",
	},
];

function IndustriesPage() {
	return (
		<>
			<PageHero
				title="Deployment solutions for your industry"
				description="Dokploy gives teams in regulated and fast-moving industries a governed platform to deploy, review, and operate applications on infrastructure they control."
				actions={
					<>
						<Action href="https://app.dokploy.com/register">Get Started</Action>
						<Action href="/contact" variant="outline">
							Contact Sales
						</Action>
					</>
				}
			/>
			<CustomerLogos />
			<Section
				title="Explore Dokploy by industry"
				description="The same deployment platform, adapted to the workflows, governance, and infrastructure requirements of your sector."
			>
				<FeatureGrid items={industries} />
			</Section>
			<CallToAction />
		</>
	);
}
