import { ChevronRight } from "lucide-react";
import { InteractiveDemo } from "./InteractiveDemo";
import { Action } from "./page/Action";
import { InstallCommand } from "./page/InstallCommand";
import { PageHero } from "./page/PageHero";

export function Hero() {
	return (
		<PageHero
			label={
				<a
					href="https://app.dokploy.com/register"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Dokploy Cloud now includes managed servers"
					className="group inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 text-[13px] text-foreground/85 transition-colors hover:border-ring hover:bg-accent"
				>
					<span className="rounded-full bg-foreground px-2 py-0.5 text-xs font-medium text-background">
						New
					</span>
					Dokploy Cloud with the server included
					<ChevronRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
				</a>
			}
			title="Simplify Application and Database Deployments"
			description="Manage containerized deployments and AI-built apps across multiple servers with ease, thanks to our all-in-one platform for developers."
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
				<div className="relative px-3 sm:px-8 lg:px-12">
					<div className="bezel tilt rounded-b-none border-b-0 pb-0 [mask-image:linear-gradient(#000_62%,transparent)]">
						<div className="surface overflow-hidden rounded-t-xl border-b-0">
							<div className="flex h-11 items-center gap-3 border-b border-border px-4">
								<div className="flex gap-1.5 sm:w-[118px]" aria-hidden>
									<span className="size-2.5 rounded-full bg-input" />
									<span className="size-2.5 rounded-full bg-input" />
									<span className="size-2.5 rounded-full bg-input" />
								</div>
								<div className="mx-auto hidden h-6 items-center truncate rounded-md border border-border bg-field px-3 text-[11px] text-muted-foreground sm:flex">
									app.dokploy.com/projects/e-commerce
								</div>
								<InteractiveDemo />
							</div>
							<img
								src="/hero-dashboard.webp"
								alt="Dokploy dashboard showing a project with multiple running services"
								width={2880}
								height={1620}
								className="block w-full"
							/>
						</div>
					</div>
				</div>
			}
		>
			<InstallCommand className="mt-6" />
		</PageHero>
	);
}
