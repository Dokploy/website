"use client";

import { CallToAction } from "@/components/CallToAction";
import { ContactFormModal } from "@/components/ContactFormModal";
import { CustomerLogos } from "@/components/CustomerLogos";
import { Action } from "@/components/page/Action";
import { BandRow } from "@/components/page/Band";
import { CheckColumns } from "@/components/page/CheckColumns";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { MediaGrid } from "@/components/page/MediaGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { Button } from "@/components/ui/button";
import {
	Box,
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
		points: [
			"Complete data sovereignty",
			"Maximum security control",
			"Compliance with strict regulations",
			"No external dependencies",
		],
	},
	{
		icon: Cloud,
		title: "Cloud Deployment",
		points: [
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

const permissionShot = (src: string, alt: string) => (
	<img
		src={src}
		alt={alt}
		width={1216}
		height={394}
		loading="lazy"
		className="w-full rounded-xl border border-border"
	/>
);

const accessItems = [
	{
		title: "Custom Roles",
		description:
			"Define roles with preset templates or build from scratch with granular permission toggles per resource.",
		image: {
			src: "/enterprise/custom-roles.webp",
			alt: "Create custom roles with fine-grained permissions",
		},
	},
	{
		title: "Git Provider Access",
		description:
			"Control which Git providers each team member can access across GitHub, GitLab, Bitbucket, and Gitea.",
		visual: permissionShot(
			"/enterprise/git-permission.webp",
			"Assign git providers to individual team members",
		),
	},
	{
		title: "Server Assignment",
		description:
			"Assign specific remote servers to individual team members so they only see what they need.",
		visual: permissionShot(
			"/enterprise/servers-permission.webp",
			"Assign remote servers to individual team members",
		),
	},
];

export function EnterpriseLanding() {
	const [contactOpen, setContactOpen] = useState(false);

	return (
		<>
			<ContactFormModal open={contactOpen} onOpenChange={setContactOpen} />
			<PageHero
				label="Enterprise"
				title="Enterprise-Grade Deployment, Your Way"
				description="Scale with confidence. Deploy on-premises or in the cloud with enterprise security, compliance, and support built for organizations that demand the best."
				actions={
					<>
						<Button size="lg" onClick={() => setContactOpen(true)}>
							Contact sales
						</Button>
						<Action href="https://docs.dokploy.com/docs/core" variant="outline">
							View documentation
						</Action>
					</>
				}
				footer={
					<WideShot
						priority
						src="/images/dokploy-audit-logs.webp"
						alt="Dokploy audit logs listing who did what across every project"
					/>
				}
			/>
			<CustomerLogos />
			<Section
				title="Built for Enterprise Teams"
				description="Everything you need to deploy, manage, and scale mission-critical applications with confidence and security."
			>
				<FeatureGrid items={features} columns={4} />
			</Section>
			<Section
				center
				title="Deploy Anywhere, Without Compromise"
				description="The flexibility to host Dokploy exactly where your business needs it—on your infrastructure or ours."
			>
				<CheckColumns items={hostingOptions} />
				<BandRow
					title="Hybrid Deployments"
					description="Need the best of both worlds? Deploy Dokploy across multiple environments with centralized management and unified monitoring."
				/>
			</Section>
			<Section
				title="Enterprise-grade governance for AI-built apps"
				description="AI tools have accelerated how teams ship software. Dokploy gives enterprises a safe way to do it, with audit trails, access controls, and isolated environments."
			>
				<FeatureGrid items={aiItems} columns={4} />
				<BandRow
					title="See how Dokploy handles AI deployment — from AI-generated code to a governed, production-ready environment."
					actions={<Action href="/deploy-ai">Explore AI deployment</Action>}
				/>
			</Section>
			<Section
				center
				title="Granular Access Control, Visualized"
				description="Powerful RBAC tools that give you complete visibility and control over who can access what—down to the individual resource level."
			>
				<MediaGrid items={accessItems} />
			</Section>
			<CallToAction
				title="Ready to Scale Enterprise?"
				description="Talk to our team about your deployment needs and discover how Dokploy Enterprise can transform your infrastructure."
				actions={
					<div className="flex flex-col items-center gap-5">
						<Button size="lg" onClick={() => setContactOpen(true)}>
							Schedule a call with sales
						</Button>
						<p className="text-sm text-muted-foreground">
							Questions? Email us at{" "}
							<a
								href="mailto:sales@dokploy.com"
								className="text-foreground underline underline-offset-4"
							>
								sales@dokploy.com
							</a>
						</p>
					</div>
				}
			/>
		</>
	);
}
