import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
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
		<>
			<PageHero
				title="One login for your entire organization"
				description="Connect Dokploy to your identity provider and manage access from a single place. Available to Enterprise plan users and as a one-off additional feature."
				actions={
					<>
						<Action href="/contact">Contact sales</Action>
						<Action href="https://docs.dokploy.com/docs/core" variant="outline">
							View documentation
						</Action>
					</>
				}
				footer={
					<WideShot
						priority
						crop
						src="/images/dokploy-users.webp"
						alt="Dokploy members list with SSO users and their roles"
					/>
				}
			/>
			<Section
				title="Authentication that scales with you"
				description="Dokploy's SSO support means your team logs in through the identity provider you already trust, so there are no separate credentials to manage."
			>
				<FeatureGrid items={coreFeatures} />
			</Section>
			<Section
				title="Powerful features for growing teams"
				description="Dokploy scales with your team, with features and plans for when you're ready to take the next step."
			>
				<FeatureGrid cards items={relatedFeatures} />
			</Section>
			<CallToAction
				title="Ready to simplify access for your team?"
				description="Talk to us about SSO and the rest of Dokploy's security features."
				actions={<Action href="/contact">Schedule a call</Action>}
			/>
		</>
	);
}
