"use client";

import Link from "@/components/ui/link";
import {
	Box,
	Check,
	Cloud,
	GitBranch,
	Headphones,
	KeyRound,
	Lock,
	Paintbrush,
	RotateCcw,
	ScrollText,
	Server,
	Shield,
	UserCog,
	Users,
} from "lucide-react";
import { useState } from "react";
import { ContactFormModal } from "./ContactFormModal";
import { Container } from "./Container";
import { CustomerLogos } from "./CustomerLogos";
import { HeroBackdrop } from "./HeroBackdrop";
import { SectionHeading } from "./SectionHeading";
import { Button } from "./ui/button";

const features = [
	{
		icon: Lock,
		title: "SSO (OIDC & SAML)",
		description:
			"Centralized sign-in with your identity provider, plus forward auth to put SSO in front of the apps you deploy.",
	},
	{
		icon: UserCog,
		title: "SCIM Provisioning",
		description:
			"Automatically provision, update, and deactivate users from Okta, Entra ID, or any SCIM 2.0 identity provider.",
	},
	{
		icon: Shield,
		title: "Audit Logs",
		description:
			"Comprehensive tracking of all system activities for compliance, security, and accountability.",
	},
	{
		icon: Users,
		title: "Fine-Grained RBAC",
		description:
			"Granular role-based access controls to ensure the right people have the right permissions.",
	},
	{
		icon: Headphones,
		title: "Custom Support & SLAs",
		description:
			"Dedicated support team with guaranteed response times and service level agreements.",
	},
	{
		icon: Server,
		title: "Flexible Hosting",
		description:
			"Deploy on-premises for maximum security or in the cloud for scalability—your infrastructure, your choice.",
	},
	{
		icon: GitBranch,
		title: "Granular User Controls",
		description:
			"Assign remote servers and specific git providers to individual team members.",
	},
	{
		icon: Paintbrush,
		title: "White Labeling",
		description:
			"Present self-hosted Dokploy as your own platform with a custom name, logos, favicon, and CSS for your organization or clients.",
	},
];

const hostingOptions = [
	{
		icon: Server,
		title: "On-Premises Deployment",
		benefits: [
			"Complete data sovereignty",
			"Maximum security control",
			"Compliance with strict regulations",
			"No external dependencies",
		],
	},
	{
		icon: Cloud,
		title: "Cloud Deployment",
		benefits: [
			"Rapid scaling capabilities",
			"Reduced infrastructure overhead",
			"Global availability",
			"Managed infrastructure",
		],
	},
];

const aiItems = [
	{
		icon: ScrollText,
		title: "Audited deployments",
		description:
			"Every deployment triggered by an AI agent or team member is logged—who did what, when, and what changed.",
	},
	{
		icon: Box,
		title: "Sandbox environments",
		description:
			"AI-built apps run in isolated containers, separated from production infrastructure. Multitenancy keeps every workspace apart.",
	},
	{
		icon: KeyRound,
		title: "Controlled access",
		description:
			"Use fine-grained RBAC and SSO to decide who can deploy, see, and approve AI-built apps at every level of the organization.",
	},
	{
		icon: RotateCcw,
		title: "Instant rollback",
		description:
			"When an AI-built app behaves unexpectedly in production, roll back in seconds—no manual intervention, no downtime spiral.",
	},
];

const FeatureCell = ({
	icon: Icon,
	title,
	description,
}: {
	icon: React.ComponentType<{ className?: string }>;
	title: string;
	description: string;
}) => (
	<div className="group/feature flex flex-col bg-background p-6 transition-colors duration-200 hover:bg-card">
		<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover/feature:border-input group-hover/feature:text-foreground">
			<Icon className="size-4" />
		</div>
		<h3 className="mb-1.5 text-[15px] font-medium tracking-[-0.01em] text-foreground">
			{title}
		</h3>
		<p className="text-sm leading-relaxed text-muted-foreground">
			{description}
		</p>
	</div>
);

const WindowFrame = ({ children }: { children: React.ReactNode }) => (
	<div className="overflow-hidden border-b border-border">
		<div className="flex h-10 items-center gap-1.5 border-b border-border px-3">
			<span className="size-2.5 rounded-full bg-border" />
			<span className="size-2.5 rounded-full bg-border" />
			<span className="size-2.5 rounded-full bg-border" />
		</div>
		{children}
	</div>
);

export function EnterpriseLanding() {
	const [contactOpen, setContactOpen] = useState(false);

	return (
		<div className="bg-background">
			<ContactFormModal open={contactOpen} onOpenChange={setContactOpen} />
			{/* Hero Section */}
			<section className="relative overflow-hidden bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative">
					<div className="text-center">
						<div className="hero-in mb-8 inline-flex items-center rounded-full border border-border bg-card/80 px-3 py-1 backdrop-blur-md">
							<span className="text-[11px] font-medium uppercase tracking-[0.08em] text-foreground">
								Enterprise
							</span>
						</div>

						<h1
							className="hero-in mx-auto max-w-4xl text-balance text-4xl font-semibold tracking-[-0.045em] text-muted-foreground sm:text-5xl lg:text-6xl"
							style={{ animationDelay: "60ms" }}
						>
							{"Enterprise-Grade "}
							<span className="text-foreground">Deployment, Your Way</span>
						</h1>

						<p
							className="hero-in mx-auto mt-6 max-w-3xl text-balance text-lg text-muted-foreground"
							style={{ animationDelay: "120ms" }}
						>
							Scale with confidence. Deploy on-premises or in the cloud with
							enterprise security, compliance, and support built for
							organizations that demand the best.
						</p>

						<div
							className="hero-in mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
							style={{ animationDelay: "180ms" }}
						>
							<Button
								size="lg"
								className="w-full sm:w-auto"
								onClick={() => setContactOpen(true)}
							>
								Contact sales
							</Button>
							<Button
								size="lg"
								variant="outline"
								className="w-full bg-background/60 backdrop-blur-md sm:w-auto"
								asChild
							>
								<Link href="https://docs.dokploy.com/docs/core" target="_blank">
									View documentation
								</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>

			<CustomerLogos />

			{/* Features Grid */}
			<section className="py-24 sm:py-32">
				<Container>
					<SectionHeading
						title="Built for Enterprise Teams"
						description="Everything you need to deploy, manage, and scale mission-critical applications with confidence and security."
					/>

					<div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
						{features.map((feature) => (
							<FeatureCell key={feature.title} {...feature} />
						))}
					</div>
				</Container>
			</section>

			{/* Hosting Flexibility Section */}
			<section className="border-t border-border py-24 sm:py-32">
				<Container>
					<SectionHeading
						title="Deploy Anywhere, Without Compromise"
						description="The flexibility to host Dokploy exactly where your business needs it—on your infrastructure or ours."
					/>

					<div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-2">
						{hostingOptions.map((option) => (
							<div
								key={option.title}
								className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input sm:p-8"
							>
								<div className="mb-6 flex items-center gap-3">
									<div className="flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
										<option.icon className="size-4" />
									</div>
									<h3 className="text-lg font-medium tracking-[-0.01em] text-foreground">
										{option.title}
									</h3>
								</div>
								<ul className="space-y-3 border-t border-border pt-6">
									{option.benefits.map((benefit) => (
										<li
											key={benefit}
											className="flex items-start gap-2.5 text-sm"
										>
											<Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
											<span className="text-foreground/90">{benefit}</span>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>

					<div className="mx-auto mt-4 max-w-5xl rounded-xl border border-border bg-card p-6 text-center sm:p-8">
						<h3 className="text-lg font-medium tracking-[-0.01em] text-foreground">
							Hybrid Deployments
						</h3>
						<p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
							Need the best of both worlds? Deploy Dokploy across multiple
							environments with centralized management and unified monitoring.
						</p>
					</div>
				</Container>
			</section>

			{/* AI governance section */}
			<section className="border-t border-border py-24 sm:py-32">
				<Container>
					<SectionHeading
						title="Enterprise-grade governance for AI-built apps"
						description="AI tools have accelerated how teams ship software. Dokploy gives enterprises a safe way to do it, with audit trails, access controls, and isolated environments."
					/>

					<div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
						{aiItems.map((item) => (
							<FeatureCell key={item.title} {...item} />
						))}
					</div>

					<div className="mx-auto mt-10 flex max-w-2xl flex-col items-center rounded-xl border border-border bg-card p-6 text-center sm:p-8">
						<p className="text-balance text-base text-muted-foreground sm:text-lg">
							See how Dokploy handles AI deployment — from AI-generated code to
							a governed, production-ready environment.
						</p>
						<Button className="mt-6" asChild>
							<Link href="/deploy-ai">Explore AI deployment</Link>
						</Button>
					</div>
				</Container>
			</section>

			{/* RBAC Screenshots Section */}
			<section className="border-t border-border py-24 sm:py-32">
				<Container>
					<SectionHeading
						title="Granular Access Control, Visualized"
						description="Powerful RBAC tools that give you complete visibility and control over who can access what—down to the individual resource level."
					/>

					<div className="mt-14 grid gap-4 md:grid-cols-3">
						<div className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-input">
							<WindowFrame>
								<div className="aspect-video w-full overflow-hidden bg-background">
									<img
										src="/enterprise/custom-roles.webp"
										alt="Create custom roles with fine-grained permissions"
										className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
									/>
								</div>
							</WindowFrame>
							<div className="p-6">
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									Custom Roles
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									Define roles with preset templates or build from scratch with
									granular permission toggles per resource.
								</p>
							</div>
						</div>

						<div className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-input">
							<WindowFrame>
								<div className="w-full overflow-hidden bg-background p-4">
									<img
										src="/enterprise/git-permission.webp"
										alt="Assign git providers to individual team members"
										className="w-full rounded-md object-contain transition duration-500 group-hover:scale-[1.02]"
									/>
								</div>
							</WindowFrame>
							<div className="p-6">
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									Git Provider Access
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									Control which Git providers each team member can access across
									GitHub, GitLab, Bitbucket, and Gitea.
								</p>
							</div>
						</div>

						<div className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-input">
							<WindowFrame>
								<div className="w-full overflow-hidden bg-background p-4">
									<img
										src="/enterprise/servers-permission.webp"
										alt="Assign remote servers to individual team members"
										className="w-full rounded-md object-contain transition duration-500 group-hover:scale-[1.02]"
									/>
								</div>
							</WindowFrame>
							<div className="p-6">
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									Server Assignment
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									Assign specific remote servers to individual team members so
									they only see what they need.
								</p>
							</div>
						</div>
					</div>
				</Container>
			</section>

			{/* CTA Section */}
			<section className="px-4 py-24 sm:py-32">
				<div className="relative mx-auto max-w-5xl overflow-hidden rounded-xl border border-border bg-card px-6 py-16 text-center sm:px-16 sm:py-20">
					<div
						aria-hidden
						className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,black,transparent)]"
					/>
					<div className="relative mx-auto max-w-xl">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Ready to Scale Enterprise?
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Talk to our team about your deployment needs and discover how
							Dokploy Enterprise can transform your infrastructure.
						</p>
						<Button
							size="lg"
							className="mt-10"
							onClick={() => setContactOpen(true)}
						>
							Schedule a call with sales
						</Button>
						<p className="mt-6 text-sm text-muted-foreground">
							Questions? Email us at{" "}
							<a
								href="mailto:sales@dokploy.com"
								className="text-foreground underline-offset-4 hover:underline"
							>
								sales@dokploy.com
							</a>
						</p>
					</div>
				</div>
			</section>
		</div>
	);
}
