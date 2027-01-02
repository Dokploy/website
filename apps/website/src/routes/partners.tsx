import { PartnerForm } from "@/components/PartnerForm";
import { Action } from "@/components/page/Action";
import { CheckList } from "@/components/page/CheckColumns";
import { Columns } from "@/components/page/Columns";
import { CellGrid } from "@/components/page/FeatureGrid";
import { Frame } from "@/components/page/Frame";
import { PageHero } from "@/components/page/PageHero";
import { H2 } from "@/components/page/Section";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { createFileRoute } from "@tanstack/react-router";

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
		available: true,
		description:
			"Premium licensing tier designed for agencies managing multiple clients.",
		features: [
			"White-label capabilities",
			"Unlimited servers",
			"Unlimited projects",
			"Unlimited organizations",
		],
		cta: "Get started",
	},
	{
		title: "Referral Program",
		badge: "Available",
		available: true,
		description: "Earn 20% commission on every customer you refer to Dokploy.",
		features: [
			"Co-marketing opportunities",
			"Partner dashboard",
			"Unique referral links",
			"20% of first-year revenue",
		],
		cta: "Get started",
	},
	{
		title: "Reseller Program",
		badge: "Coming Soon",
		available: false,
		description:
			"Sell Dokploy directly in your market with local presence and relationships.",
		features: [
			"Strategic market access",
			"Cultural advantage",
			"Leverage local expertise",
			"Market expansion opportunity",
		],
		cta: "Express interest",
	},
];

function PartnersPage() {
	return (
		<>
			<PageHero
				title="Partner with Dokploy"
				description="Join our partner program to unlock premium features, earn revenue through referrals, and scale your agency operations."
				actions={<Action href="#get-started">Become a Partner</Action>}
				footer={
					<CellGrid fill>
						{PROGRAMS.map((program) => (
							<div
								key={program.title}
								className="flex flex-col bg-background p-5 sm:p-6 lg:p-8"
							>
								<span className="mb-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-xs text-muted-foreground">
									<span
										className={cn(
											"size-1.5 rounded-full",
											program.available ? "bg-emerald-500" : "bg-ring",
										)}
									/>
									{program.badge}
								</span>
								<h2 className="text-lg font-medium tracking-[-0.02em] text-foreground">
									{program.title}
								</h2>
								<p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
									{program.description}
								</p>
								<CheckList items={program.features} className="mb-8 mt-6" />
								<Button asChild variant="outline" className="mt-auto w-full">
									<Link href="#get-started">{program.cta}</Link>
								</Button>
							</div>
						))}
					</CellGrid>
				}
			/>
			<section id="get-started" className="scroll-mt-14 border-t border-border">
				<Frame marks>
					<Columns
						aside={
							<>
								<h2 className={H2}>Get Started</h2>
								<p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
									Join our partner program and start growing with Dokploy.
								</p>
							</>
						}
					>
						<div className="rounded-xl border border-border bg-card p-5 sm:p-8">
							<PartnerForm />
						</div>
					</Columns>
				</Frame>
			</section>
		</>
	);
}
