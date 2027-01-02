import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Activity, Gauge, GitBranch, Users } from "lucide-react";

const metadata: Metadata = {
	title: "Dokploy vs. Other PaaS: Comparison Pages",
	description:
		'How does Dokploy compare to other application deployment, database management, and PaaS solutions? Learn on our "Dokploy vs." alternative comparison pages.',
};

export const Route = createFileRoute("/comparison")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: ComparisonPage,
});

const competitors = [
	{
		name: "Coolify",
		href: "/dokploy-vs-coolify",
		description:
			"See how Dokploy's polished UI, monitoring, and automation compare to Coolify's indie-dev approach.",
	},
	{
		name: "Portainer",
		href: "/dokploy-vs-portainer",
		description:
			"Compare Dokploy's full deployment platform against Portainer's container management focus.",
	},
	{
		name: "CapRover",
		href: "/dokploy-vs-caprover",
		description:
			"Discover why teams choose Dokploy over CapRover for monitoring, backups, and team collaboration.",
	},
	{
		name: "Dokku",
		href: "/dokploy-vs-dokku",
		description:
			"See how Dokploy's visual dashboard and built-in tooling compare to Dokku's CLI-first workflow.",
	},
	{
		name: "Render",
		href: "/dokploy-vs-render",
		description:
			"Compare Dokploy's self-hosted infrastructure ownership to Render's fully managed, per-service PaaS.",
	},
	{
		name: "Railway",
		href: "/dokploy-vs-railway",
		description:
			"See how Dokploy's flat per-server pricing and native Docker Compose support compare to Railway's usage-based managed platform.",
	},
	{
		name: "Vercel",
		href: "/dokploy-vs-vercel",
		description:
			"See how Dokploy's Docker-native, full-stack deployment compares to Vercel's serverless, frontend-first platform.",
	},
	{
		name: "Easypanel",
		href: "/dokploy-vs-easypanel",
		description:
			"See why Dokploy is the best Easypanel alternative for teams that need flexible deployment and the ability to scale.",
	},
];

const whyDokploy = [
	{
		icon: GitBranch,
		title: "Deploy straight from your repo",
		description:
			"Dokploy is built for actual application deployment, not just container management. You connect your repo, push code, and Dokploy handles builds, containers, routing, and SSL without the extra scripts or side tools you end up stitching together elsewhere.",
	},
	{
		icon: Activity,
		title: "Monitor and back up by default",
		description:
			"Dokploy gives you real-time metrics, CPU and memory threshold alerts, and scheduled S3-compatible backups in the same product. That means less setup, fewer moving parts, and a much shorter path from learning that something's wrong to fixing the problem.",
	},
	{
		icon: Users,
		title: "Scale across teams and servers",
		description:
			"Dokploy fits the way teams actually work once a project stops being a solo side build. With multi-user support, RBAC, project grouping, and multi-server deployments, it gives you room to grow without forcing a platform switch later.",
	},
	{
		icon: Gauge,
		title: "Move faster in a polished UI",
		description:
			"Dokploy keeps the workflow clean, responsive, and predictable, which has a big impact when you're deploying often. It also combines lightweight resource usage with a more refined interface, so you get less friction in the day-to-day and less overhead on the server side.",
	},
];

function ComparisonPage() {
	return (
		<>
			<PageHero
				title="Dokploy vs."
				description="Read our comparison pages to discover why so many people are choosing Dokploy."
				actions={
					<Action href="https://app.dokploy.com/register">Get started</Action>
				}
				footer={
					<FeatureGrid
						columns={4}
						heading="h2"
						items={competitors.map(({ name, href, description }) => ({
							title: `Dokploy vs. ${name}`,
							href,
							description,
						}))}
					/>
				}
			/>
			<Section title="Why Dokploy is the best PaaS solution for scaling teams">
				<FeatureGrid items={whyDokploy} columns={2} />
			</Section>
			<CallToAction />
		</>
	);
}
