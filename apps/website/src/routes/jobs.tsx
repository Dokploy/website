import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

const metadata: Metadata = {
	title: "Dokploy Jobs & Open Positions",
	description:
		"Join Dokploy and help developers and teams ship faster with open-source and scalable deployment tools built for the modern web.",
};

export const Route = createFileRoute("/jobs")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: JobsPage,
});

const OPEN_POSITIONS: {
	title: string;
	region: string;
	description: string;
	href: string;
}[] = [];

function JobsPage() {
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
							Join our company and help redefine how the world deploys software.
						</h1>
						<p
							className="hero-in mt-6 text-balance text-lg text-muted-foreground"
							style={{ animationDelay: "60ms" }}
						>
							We&apos;re a small, focused team building tools that developers
							actually love. If you care about open source, developer
							experience, and shipping things that matter — you&apos;ll fit
							right in.
						</p>
						<Button
							asChild
							size="lg"
							className="hero-in mt-10"
							style={{ animationDelay: "120ms" }}
						>
							<Link href="#open-positions">See open positions</Link>
						</Button>
					</div>
				</Container>
			</section>

			{/* Open Positions */}
			<section id="open-positions" className="relative py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-4xl">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Open positions
						</h2>

						<div className="mt-10">
							{OPEN_POSITIONS.length > 0 ? (
								<div className="divide-y divide-border overflow-hidden rounded-xl border border-border">
									{OPEN_POSITIONS.map((position) => (
										<div
											key={position.title}
											className="flex flex-col gap-4 bg-background p-6 transition-colors hover:bg-card sm:flex-row sm:items-center sm:justify-between"
										>
											<div className="flex flex-col gap-1.5">
												<div className="flex flex-wrap items-center gap-3">
													<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
														{position.title}
													</h3>
													<span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
														<MapPin className="size-3" />
														{position.region}
													</span>
												</div>
												<p className="text-sm leading-relaxed text-muted-foreground">
													{position.description}
												</p>
											</div>
											<Link
												href={position.href}
												className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md border border-input bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
											>
												Learn more
												<ArrowRight className="size-4" />
											</Link>
										</div>
									))}
								</div>
							) : (
								<div className="rounded-xl border border-dashed border-border bg-card/50 p-12 text-center">
									<p className="text-sm text-muted-foreground">
										No open positions at the moment. Check back soon.
									</p>
								</div>
							)}
						</div>
					</div>
				</Container>
			</section>
		</div>
	);
}
