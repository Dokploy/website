import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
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
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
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
			<section className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
							One login for your entire organization
						</h1>
						<p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
							Connect Dokploy to your identity provider and manage access from a
							single place. Available to Enterprise plan users and as a one-off
							additional feature.
						</p>
						<div className="mt-10 flex flex-wrap items-center justify-center gap-3">
							<Button size="lg" asChild>
								<Link href="/contact">Contact sales</Link>
							</Button>
							<Button
								size="lg"
								variant="outline"
								className="bg-background/60 backdrop-blur-md"
								asChild
							>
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
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Authentication that scales with you
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Dokploy&apos;s SSO support means your team logs in through the
							identity provider you already trust, so there are no separate
							credentials to manage.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
						{coreFeatures.map((feature) => (
							<div
								key={feature.title}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-input group-hover:text-foreground">
									<feature.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{feature.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{feature.description}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Powerful features for growing teams */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Powerful features for growing teams
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Dokploy scales with your team, with features and plans for when
							you&apos;re ready to take the next step.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-3">
						{relatedFeatures.map((feature) => (
							<Link
								key={feature.title}
								href={feature.href}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-input group-hover:text-foreground">
									<feature.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{feature.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{feature.description}
								</p>
							</Link>
						))}
					</div>
				</Container>
			</section>

			{/* CTA */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Ready to simplify access for your team?
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Talk to us about SSO and the rest of Dokploy&apos;s security
							features.
						</p>
						<div className="mt-10">
							<Button size="lg" asChild>
								<Link href="/contact">Schedule a call</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>
		</div>
	);
}
