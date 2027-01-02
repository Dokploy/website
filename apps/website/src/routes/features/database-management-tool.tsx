import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { FaqSection } from "@/components/page/FaqSection";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { Split } from "@/components/page/Split";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	AlertTriangle,
	Archive,
	Container as ContainerIcon,
	Cpu,
	Database,
	FileText,
	HardDrive,
	KeyRound,
	Keyboard,
	Link2,
	Lock,
	RotateCcw,
	ShieldCheck,
	Terminal,
} from "lucide-react";

const metadata: Metadata = {
	title: "Database Management Tool & Deployment Software",
	description:
		"Create, manage, and back up databases easily with Dokploy's database management tool, and customize the process to suit your project needs.",
};

export const Route = createFileRoute("/features/database-management-tool")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: DatabaseManagementToolPage,
});

const databaseSystems = [
	{
		icon: Database,
		title: "PostgreSQL",
		description:
			"A robust, SQL-compliant relational database with high reliability\u2014a solid choice for production workloads that handle structured and transactional data and demand consistency and standards compliance.",
	},
	{
		icon: Database,
		title: "MySQL",
		description:
			"A widely used open source relational database known for its high performance and flexibility, with broad ecosystem support across frameworks and hosting environments.",
	},
	{
		icon: Database,
		title: "MariaDB",
		description:
			"A free and open source fork of MySQL with additional features and improved performance, maintained by an active community and great for MySQL applications.",
	},
	{
		icon: Database,
		title: "MongoDB",
		description:
			"A NoSQL database built for high scalability and flexibility, well-suited to applications with unstructured or semi-structured data and evolving data sources.",
	},
	{
		icon: Database,
		title: "Redis",
		description:
			"An in-memory key-value store often used as a database, cache, and message broker\u2014fast by design and easy to integrate for high-performance operations.",
	},
	{
		icon: Database,
		title: "libSQL",
		description:
			"An open source fork of SQLite that runs as a server, with support for primary and replica nodes\u2014a lightweight option for edge and embedded-style workloads.",
	},
];

const protectionFeatures = [
	{
		icon: Archive,
		title: "Backups",
		description:
			"Schedule automated backups for PostgreSQL, MySQL, MariaDB, MongoDB, and libSQL\u2014including databases running inside a Docker Compose stack\u2014and route them directly to an S3-compatible bucket of your choice. Redis data is covered by volume backups. Set a cron schedule, define a prefix, choose how many backups to keep, and test your configuration before relying on it so you know your stored data is secure before you ever need to recover it.",
	},
	{
		icon: FileText,
		title: "Logs",
		description:
			"View real-time logs from any running database directly in your Dokploy dashboard. Spot errors as they happen, trace unexpected behavior back to its source, and keep a clear record of what\u2019s happening inside your containers.",
	},
	{
		icon: RotateCcw,
		title: "Restore",
		description:
			"Restore any database from a backup stored in your S3 bucket in a few clicks\u2014critical for disaster recovery when you need to act fast. Select the source bucket, search for your backup file with autocomplete, and kick off the restoration process\u2014Dokploy handles the correct restore commands automatically.",
	},
	{
		icon: Link2,
		title: "Connections",
		description:
			"Connect to databases internally within your network or expose them externally via a generated connection URL. Use internal credentials for applications running in the same environment, and configure external access only when needed, with security controls in place to protect sensitive data.",
	},
];

const advancedOptions = [
	{
		icon: ContainerIcon,
		title: "Custom Docker Image",
		description:
			"Swap out the default Docker image for any database with one that fits your exact requirements and database development workflow.",
	},
	{
		icon: Terminal,
		title: "Run Command",
		description:
			"Execute custom commands directly inside the container for advanced management, complex queries, or troubleshooting.",
	},
	{
		icon: HardDrive,
		title: "Volumes",
		description:
			"Configure persistent storage volumes to make sure your data survives deployments and restarts.",
	},
	{
		icon: Cpu,
		title: "Resources",
		description:
			"Adjust CPU and memory allocation per database to optimize database performance and keep resource usage predictable as your infrastructure grows.",
	},
	{
		icon: Keyboard,
		title: "Keyboard Shortcuts",
		description:
			"Navigate between database tabs instantly with built-in keyboard shortcuts, keeping your workflow fast.",
	},
	{
		icon: AlertTriangle,
		title: "Danger Zone",
		description:
			"When you need a clean slate, the Danger Zone lets you rebuild the database and wipe its data in one controlled action.",
	},
];

const securityFeatures = [
	{
		icon: Lock,
		title: "Your server, your data",
		description:
			"Dokploy creates Docker containers on your own server. Your database data never leaves your infrastructure\u2014you have full ownership and control over where it lives.",
	},
	{
		icon: KeyRound,
		title: "Isolated containers",
		description:
			"Each database runs in its own Docker container, isolated from other services. You control networking, access, and exposure\u2014nothing is shared unless you configure it.",
	},
	{
		icon: ShieldCheck,
		title: "No third-party access",
		description:
			"Dokploy doesn\u2019t store or proxy your data. Everything runs on your machine, so there\u2019s no middleman between your applications and your databases.",
	},
];

const faqs = [
	{
		question: "What are the key features of database management tools?",
		answer:
			"The best database management tools let you deploy, monitor, and optimize performance across multiple database systems from a single interface. Core capabilities typically include automated backups, connection management, resource controls, and the ability to track database changes over time. Support for custom functions, environment variables, and data privacy controls are also important\u2014especially for teams managing sensitive workloads in production.",
	},
	{
		question: "What is the best database management tool?",
		answer:
			"There\u2019s no single best tool. The right choice depends on your specific use cases, team size, and infrastructure. Some tools require expertise to configure and come with a steeper learning curve, which can slow teams down. Dokploy is designed to remove that friction and improve database performance, offering a secure, scalable solution that covers deployment, monitoring, backups, and data privacy without requiring specialist knowledge. It won\u2019t replace dedicated analysis or AI assistant tooling, but it gives developers a reliable foundation for managing databases in production.",
	},
	{
		question: "What database systems does Dokploy support?",
		answer:
			"Dokploy supports six widely used database tools: PostgreSQL, MySQL, MariaDB, MongoDB, Redis, and libSQL. That covers the most common SQL server databases and NoSQL use cases, from relational workloads that rely on structured query language to flexible document and key-value stores. All six\u2014both SQL databases and noSQL systems\u2014can be deployed and monitored using the same tools and workflows inside Dokploy. Scheduled database backups cover every engine except Redis, which you protect with volume backups.",
	},
];

function DatabaseManagementToolPage() {
	return (
		<>
			<PageHero
				title="Database Management, Done Right"
				description="Create, manage, and back up databases easily with Dokploy's database tool, and customize the process to suit your project needs. Deploy in minutes, maintain full control over your stored data, and recover fast when it matters."
				actions={
					<>
						<Action
							href="https://app.dokploy.com/register"
							label="Get Started with Dokploy"
						>
							Get Started
						</Action>
						<Action href="/contact" label="Contact Us" variant="outline">
							Contact Us
						</Action>
					</>
				}
				footer={
					<WideShot
						priority
						src="/images/dokploy-backups.webp"
						alt="Dokploy PostgreSQL service with its scheduled backups"
					/>
				}
			/>
			<Section
				title="Deploy the database you already use"
				description="Dokploy's database management tool supports six widely used database systems out of the box, so you're not locked into a single technology. You pick what fits your stack and your data management needs."
			>
				<FeatureGrid cards items={databaseSystems} />
			</Section>
			<Split
				title="Watch your databases in real time"
				description="Dokploy surfaces live monitoring graphs for memory, CPU, disk, and network directly in the dashboard. The data updates as you view it, so you can see exactly what your database is doing and catch problems before they become incidents."
				image={{
					src: "/images/dokploy-monitoring-dashboard.webp",
					alt: "Dokploy monitoring dashboard showing CPU, memory and disk metrics",
				}}
			/>
			<Section
				title="Protect, recover, and connect with confidence"
				description="Automated backups, transparent logs, straightforward restores, and flexible connection options. Everything you need to manage a database reliably, all in one place."
			>
				<FeatureGrid items={protectionFeatures} columns={2} />
			</Section>
			<Section
				title="Advanced options, your way"
				description="Dokploy goes beyond the basics, giving you granular control over how each database runs, from the image it uses to the resources it consumes and everything in between."
			>
				<FeatureGrid items={advancedOptions} />
			</Section>
			<Section
				title="Your data stays secure"
				description="Your database data is stored on your own server. Dokploy creates Docker containers on your infrastructure, so you have full control over your data—no third parties, no external dependencies."
			>
				<FeatureGrid cards items={securityFeatures} />
			</Section>
			<FaqSection title="Database management tool FAQs" items={faqs} />
			<CallToAction
				title="Start managing databases smarter"
				description="Dokploy gives you everything you need to deploy, monitor, and protect your databases—without the complexity. Create your account and have your first database running in minutes with our database management tool."
				actions={
					<Action href="https://app.dokploy.com">Create your account</Action>
				}
			/>
		</>
	);
}
