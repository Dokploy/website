import { Container } from "@/components/Container";
import AnimatedGridPattern from "@/components/ui/animated-grid-pattern";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	KeyRound,
	Link2,
	Lock,
	Paintbrush,
	ScrollText,
	Shield,
	ShieldCheck,
	UserMinus,
	Users,
} from "lucide-react";

const metadata: Metadata = {
	title: "Single Sign-On for Businesses and Enterprise Teams",
	description:
		"Connect Dokploy to your existing identity provider with SSO. Centralize access control and keep your organization secure at scale.",
};

export const Route = createFileRoute("/features/single-sign-on")({
	head: () => buildHead(metadata),
	component: SingleSignOnPage,
});

const coreFeatures = [
	{
		icon: Link2,
		title: "Connect your existing identity provider",
		description:
			"Dokploy supports SSO via OpenID Connect (OIDC) and SAML, so it works with Okta, Microsoft Entra ID (Azure AD), Auth0, Keycloak, Zitadel, and any other compliant provider. You configure each one with standard OIDC or SAML 2.0 endpoints, and OIDC discovery fills them in from the issuer URL.",
	},
	{
		icon: Users,
		title: "Remove friction for your team",
		description:
			"With SSO enabled, your team signs in to Dokploy using the same credentials they use across the rest of your organization\u2014no extra passwords, no separate accounts to keep in sync.",
	},
	{
		icon: ShieldCheck,
		title: "Enforce centralized access policies",
		description:
			"Authentication flows through your identity provider, so you can apply your existing security policies\u2014MFA requirements, conditional access rules, session timeouts\u2014without configuring them separately in Dokploy.",
	},
	{
		icon: UserMinus,
		title: "Provision and deprovision automatically",
		description:
			"With SCIM 2.0 provisioning, your identity provider creates, updates, and deactivates Dokploy accounts as your directory changes. When someone leaves, their access is revoked automatically\u2014no manual cleanup across multiple tools.",
	},
	{
		icon: Shield,
		title: "Protect deployed apps with forward auth",
		description:
			"Put the applications you deploy behind your OIDC provider, so internal tools require a company login before anyone reaches them. Forward auth works with OIDC providers.",
	},
	{
		icon: Lock,
		title: "Enforce SSO for everyone",
		description:
			"On self-hosted instances, require every member to sign in through your identity provider and turn off email and password sign-in.",
	},
];

const relatedFeatures = [
	{
		icon: Shield,
		title: "RBAC",
		description:
			"Define exactly what each user can do once they\u2019re in Dokploy, with granular role and permission controls across projects, services, and features.",
		href: "/features/role-based-access-control",
	},
	{
		icon: ScrollText,
		title: "Audit logs",
		description:
			"Keep a full record of every login, logout, and action taken across your Dokploy environment for compliance and accountability.",
		href: "/features/audit-logs",
	},
	{
		icon: Paintbrush,
		title: "White labeling",
		description:
			"Present Dokploy as your own product, with custom branding for your clients or organization.",
		href: "/features/white-labeling",
	},
];

function SingleSignOnPage() {
	return (
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border/30 bg-black py-20 sm:py-32">
				<AnimatedGridPattern
					numSquares={30}
					maxOpacity={0.1}
					height={40}
					width={40}
					duration={3}
					repeatDelay={1}
					className="[mask-image:radial-gradient(800px_circle_at_center,white,transparent)] absolute inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
				/>
				<Container className="relative z-10">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="font-display text-4xl tracking-tight text-white sm:text-5xl lg:text-6xl">
							One login for your entire organization
						</h1>
						<p className="mt-6 text-lg text-muted-foreground">
							Connect Dokploy to your identity provider and manage access from a
							single place. Available to Enterprise plan users and as a one-off
							additional feature.
						</p>
						<div className="mt-10 flex flex-wrap items-center justify-center gap-4">
							<Button className="rounded-full" asChild>
								<Link href="/contact">Contact sales</Link>
							</Button>
							<Button variant="outline" className="rounded-full" asChild>
								<Link
									href="https://docs.dokploy.com/docs/core"
									target="_blank"
									rel="noopener noreferrer"
								>
									View documentation
								</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>

			{/* Authentication that scales with you */}
			<section className="border-b border-border/30 py-20 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="font-display text-3xl tracking-tight sm:text-4xl">
							Authentication that scales with you
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							Dokploy&apos;s SSO support means your team logs in through the
							identity provider you already trust, so there are no separate
							credentials to manage.
						</p>
					</div>
					<div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2">
						{coreFeatures.map((feature) => (
							<div
								key={feature.title}
								className="rounded-xl border border-border/50 bg-card p-6"
							>
								<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
									<feature.icon className="h-6 w-6" />
								</div>
								<h3 className="text-xl font-semibold">{feature.title}</h3>
								<p className="mt-3 text-sm text-muted-foreground">
									{feature.description}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Powerful features for growing teams */}
			<section className="border-b border-border/30 bg-black py-20 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
							Powerful features for growing teams
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							Dokploy scales with your team, with features and plans for when
							you&apos;re ready to take the next step.
						</p>
					</div>
					<div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-3">
						{relatedFeatures.map((feature) => (
							<Link
								key={feature.title}
								href={feature.href}
								className="rounded-xl border border-border/50 bg-card p-6 transition hover:border-border"
							>
								<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
									<feature.icon className="h-6 w-6" />
								</div>
								<h3 className="text-lg font-semibold text-white">
									{feature.title}
								</h3>
								<p className="mt-3 text-sm text-muted-foreground">
									{feature.description}
								</p>
							</Link>
						))}
					</div>
				</Container>
			</section>

			{/* CTA */}
			<section className="border-b border-border/30 py-20 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="font-display text-3xl tracking-tight sm:text-4xl">
							Ready to simplify access for your team?
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							Talk to us about SSO and the rest of Dokploy&apos;s security
							features.
						</p>
						<div className="mt-10">
							<Button className="rounded-full" asChild>
								<Link href="/contact">Schedule a call</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>
		</div>
	);
}
