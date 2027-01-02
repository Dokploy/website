import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	KeyRound,
	Link2,
	MonitorCheck,
	Moon,
	Palette,
	ScrollText,
	Shield,
	TriangleAlert,
	Type,
} from "lucide-react";

const metadata: Metadata = {
	title: "White Label Deployment Platform",
	description:
		"Rebrand Dokploy as your own product. Customize the name, logo, colors and more to deliver a seamless experience under your own brand.",
};

export const Route = createFileRoute("/features/white-labeling")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: WhiteLabelingPage,
});

const coreFeatures = [
	{
		icon: Type,
		title: "Customize your name and logo",
		description:
			"Replace Dokploy across the entire interface with your own application name. Point to your logo for the sidebar and the login page, and set a custom favicon so your branding carries through to the browser tab.",
	},
	{
		icon: Palette,
		title: "Style the interface to match your brand",
		description:
			"The custom CSS editor gives you direct control over the look and feel of the platform. Load the default theme variables as a starting point, then adjust colors, backgrounds, and button styles to match your brand guidelines.",
	},
	{
		icon: Link2,
		title: "Control the metadata and support links",
		description:
			"Set your own app name and description, footer text, social preview image, and documentation and support links, so users are always directed to your resources, not Dokploy\u2019s.",
	},
	{
		icon: MonitorCheck,
		title: "Preview changes before you ship them",
		description:
			"The live preview panel shows how your branding will look across key parts of the interface before you save anything, reducing the risk of pushing changes that break your user experience.",
	},
	{
		icon: Moon,
		title: "Brand both light and dark mode",
		description:
			"Set separate logos and favicons for light and dark themes so your brand stays legible whichever mode your users choose.",
	},
	{
		icon: TriangleAlert,
		title: "Customize error and recovery pages",
		description:
			"Write your own error page title and description, and replace the password reset instructions with guidance and a support email that fit your organization.",
	},
];

const relatedFeatures = [
	{
		icon: Shield,
		title: "RBAC",
		description:
			"Define exactly what each user can do once they\u2019re in Dokploy, with fine-grained permissions across projects, features, and services.",
		href: "/features/role-based-access-control",
	},
	{
		icon: KeyRound,
		title: "SSO",
		description:
			"Centralize authentication with your existing identity provider for secure, seamless access across your organization.",
		href: "/features/single-sign-on",
	},
	{
		icon: ScrollText,
		title: "Audit logs",
		description:
			"Keep a full record of every action taken across your environment for compliance and accountability.",
		href: "/features/audit-logs",
	},
];

function WhiteLabelingPage() {
	return (
		<>
			<PageHero
				title="Deploy applications under your own brand"
				description="Replace every Dokploy mention with your own name, logo, branding, and visual identity. Available on self-hosted Enterprise instances."
				actions={
					<>
						<Action href="/contact">Contact sales</Action>
						<Action href="https://docs.dokploy.com/docs/core" variant="outline">
							View documentation
						</Action>
					</>
				}
			/>
			<Section
				title="Your product, your brand"
				description="Dokploy's white labeling lets enterprise teams and agencies deliver a fully branded, professional deployment platform."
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
				title="Ready to launch your own platform?"
				description="Talk to us about white labeling and the rest of Dokploy's higher-tier features."
				actions={<Action href="/contact">Schedule a call</Action>}
			/>
		</>
	);
}
