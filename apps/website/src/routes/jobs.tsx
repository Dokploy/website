import { Action } from "@/components/page/Action";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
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
		<>
			<PageHero
				title="Join our company and help redefine how the world deploys software."
				description="We're a small, focused team building tools that developers actually love. If you care about open source, developer experience, and shipping things that matter — you'll fit right in."
				actions={<Action href="#open-positions">See open positions</Action>}
			/>
			<Section id="open-positions" title="Open positions">
				<div className="border-t border-border">
					{OPEN_POSITIONS.length > 0 ? (
						<ul className="divide-y divide-border">
							{OPEN_POSITIONS.map((position) => (
								<li
									key={position.title}
									className="flex flex-col gap-4 px-5 py-6 transition-colors hover:bg-card sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
								>
									<div className="flex flex-col gap-1.5">
										<div className="flex flex-wrap items-center gap-3">
											<h3 className="text-base font-medium tracking-[-0.015em] text-foreground">
												{position.title}
											</h3>
											<span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 text-xs text-muted-foreground">
												<MapPin className="size-3" />
												{position.region}
											</span>
										</div>
										<p className="text-sm leading-relaxed text-muted-foreground">
											{position.description}
										</p>
									</div>
									<Action href={position.href} variant="outline" size="default">
										Learn more
										<ArrowRight className="size-4" />
									</Action>
								</li>
							))}
						</ul>
					) : (
						<div className="dot-fill px-5 py-20 text-center sm:py-28">
							<p className="text-sm text-muted-foreground">
								No open positions at the moment. Check back soon.
							</p>
						</div>
					)}
				</div>
			</Section>
		</>
	);
}
