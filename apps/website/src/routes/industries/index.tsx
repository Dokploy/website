import { CallToAction } from "@/components/CallToAction";
import { Container } from "@/components/Container";
import { CustomerLogos } from "@/components/CustomerLogos";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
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
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative z-10">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
							Deployment solutions for your industry
						</h1>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							Dokploy gives teams in regulated and fast-moving industries a
							governed platform to deploy, review, and operate applications on
							infrastructure they control.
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
					</div>
				</Container>
			</section>

			<CustomerLogos className="border-b border-border" />

			{/* Industries grid */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Explore Dokploy by industry
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							The same deployment platform, adapted to the workflows,
							governance, and infrastructure requirements of your sector.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{industries.map((industry) => (
							<Link
								key={industry.title}
								href={industry.href}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-input group-hover:text-foreground">
									<industry.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{industry.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{industry.description}
								</p>
							</Link>
						))}
					</div>
				</Container>
			</section>

			{/* Final CTA */}
			<CallToAction />
		</div>
	);
}
