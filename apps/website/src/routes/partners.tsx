import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { PartnerForm } from "@/components/PartnerForm";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import clsx from "clsx";
import { Check } from "lucide-react";

const metadata: Metadata = {
	title: "Partners",
	description:
		"Join the Dokploy partner program. Agency plan, referral program, and reseller options.",
};

export const Route = createFileRoute("/partners")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: PartnersPage,
});

const PROGRAMS = [
	{
		title: "Agency Plan",
		badge: "Available",
		badgeVariant: "default" as const,
		description:
			"Premium licensing tier designed for agencies managing multiple clients.",
		features: [
			"White-label capabilities",
			"Unlimited servers",
			"Unlimited projects",
			"Unlimited organizations",
		],
		cta: "Get started",
		href: "#get-started",
	},
	{
		title: "Referral Program",
		badge: "Available",
		badgeVariant: "default" as const,
		description: "Earn 20% commission on every customer you refer to Dokploy.",
		features: [
			"Co-marketing opportunities",
			"Partner dashboard",
			"Unique referral links",
			"20% of first-year revenue",
		],
		cta: "Get started",
		href: "#get-started",
	},
	{
		title: "Reseller Program",
		badge: "Coming Soon",
		badgeVariant: "secondary" as const,
		description:
			"Sell Dokploy directly in your market with local presence and relationships.",
		features: [
			"Strategic market access",
			"Cultural advantage",
			"Leverage local expertise",
			"Market expansion opportunity",
		],
		cta: "Express interest",
		href: "#get-started",
	},
];

function PartnersPage() {
	return (
		<div className="relative bg-background">
			{/* Hero */}
			<section className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative">
					<div className="mx-auto max-w-3xl text-center">
						<h1 className="hero-in text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
							Partner with Dokploy
						</h1>
						<p
							className="hero-in mt-6 text-balance text-lg text-muted-foreground"
							style={{ animationDelay: "60ms" }}
						>
							Join our partner program to unlock premium features, earn revenue
							through referrals, and scale your agency operations.
						</p>
						<Button
							asChild
							size="lg"
							className="hero-in mt-10"
							style={{ animationDelay: "120ms" }}
						>
							<Link href="#get-started">Become a Partner</Link>
						</Button>
					</div>
				</Container>
			</section>

			{/* Program cards */}
			<section className="relative border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
						{PROGRAMS.map((program) => (
							<div
								key={program.title}
								className="flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<span
									className={clsx(
										"mb-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-background px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em]",
										program.badgeVariant === "default"
											? "text-foreground"
											: "text-muted-foreground",
									)}
								>
									{program.badgeVariant === "default" && (
										<span className="size-1.5 rounded-full bg-emerald-500" />
									)}
									{program.badge}
								</span>
								<h2 className="text-lg font-medium tracking-[-0.01em] text-foreground">
									{program.title}
								</h2>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{program.description}
								</p>
								<ul className="mt-5 flex flex-col gap-2.5 border-t border-border pt-5 text-sm text-muted-foreground">
									{program.features.map((f) => (
										<li key={f} className="flex items-center gap-2.5">
											<Check className="size-4 shrink-0 text-emerald-500" />
											{f}
										</li>
									))}
								</ul>
								<div className="mt-auto pt-6">
									<Button asChild variant="outline" className="w-full">
										<Link href={program.href}>{program.cta}</Link>
									</Button>
								</div>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Get Started / Form */}
			<section id="get-started" className="relative py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl">
						<SectionHeading
							title="Get Started"
							description="Join our partner program and start growing with Dokploy."
						/>
						<div className="mt-12 rounded-xl border border-border bg-card p-6 sm:p-8">
							<PartnerForm />
						</div>
					</div>
				</Container>
			</section>
		</div>
	);
}
