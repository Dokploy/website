"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export function CallToAction() {
	return (
		<section id="get-started-today" className="px-4 py-24 sm:py-32">
			<div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-card px-6 py-16 text-center sm:px-16 sm:py-20">
				<div
					aria-hidden
					className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,black,transparent)]"
				/>
				<div
					aria-hidden
					className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,hsl(0_0%_98%/0.08),transparent)]"
				/>
				<div className="relative mx-auto max-w-xl">
					<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
						Unlock Your Deployment Potential with Dokploy Cloud
					</h2>
					<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
						Skip running the control plane yourself—Dokploy Cloud hosts and
						updates the dashboard for you. Connect your own servers, deploy and
						manage Docker containers, and secure your traffic with Traefik.
					</p>

					<Button size="lg" className="mt-10" asChild>
						<Link
							href={"https://app.dokploy.com/register"}
							aria-label="Create a Dokploy Cloud account"
							target="_blank"
							className="group"
						>
							Create an account
							<ChevronRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
						</Link>
					</Button>
				</div>
			</div>
		</section>
	);
}
