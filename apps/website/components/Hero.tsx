"use client";
import Link from "@/components/ui/link";
import { Check, ChevronRight, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import HeroVideoDialog from "./ui/hero-video-dialog";

const INSTALL_COMMAND = "curl -sSL https://dokploy.com/install.sh | sh";

export function Hero() {
	const [isCopied, setIsCopied] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => {
			setIsCopied(false);
		}, 2000);
		return () => clearTimeout(timer);
	}, [isCopied]);

	return (
		<section className="relative overflow-hidden bg-background px-4 sm:px-8">
			<div
				aria-hidden
				className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[640px]"
			/>
			<div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 pb-16 pt-20 text-center sm:pt-24 lg:pt-28">
				<a
					href="https://app.dokploy.com/register"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Dokploy Cloud now includes managed servers"
					className="lp-fu group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-1.5 pr-3.5 text-[13px] text-neutral-300 transition-colors hover:border-white/25 hover:bg-neutral-900"
				>
					<span className="rounded-full bg-foreground px-2 py-0.5 text-xs font-medium text-background">
						New
					</span>
					Dokploy Cloud with the server included
					<ChevronRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
				</a>

				<h1
					className="lp-fu mx-auto max-w-3xl text-balance text-[40px] font-normal leading-[1.05] tracking-[-0.04em] text-foreground sm:text-[56px] lg:text-[64px]"
					style={{ animationDelay: "80ms" }}
				>
					Simplify Application and Database Deployments
				</h1>

				<p
					className="lp-fu mx-auto max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
					style={{ animationDelay: "160ms" }}
				>
					Manage containerized deployments and AI-built apps across multiple
					servers with ease, thanks to our all-in-one platform for developers.
				</p>

				<div
					className="lp-fu mt-2 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
					style={{ animationDelay: "240ms" }}
				>
					<Link
						href="https://app.dokploy.com/register"
						aria-label="Get Started with Dokploy"
						target="_blank"
						className="group inline-flex h-10 w-full items-center rounded-lg justify-center gap-1.5 bg-foreground px-5 text-sm font-semibold text-background transition-colors hover:bg-neutral-300 sm:w-auto"
					>
						Get Started
						<ChevronRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
					</Link>
					<Link
						href="/contact"
						aria-label="Contact Us"
						className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-white/15 bg-white/[0.02] px-5 text-sm font-medium text-foreground transition-colors hover:border-white/25 hover:bg-neutral-900 sm:w-auto"
					>
						Contact Us
					</Link>
				</div>

				<div
					className="lp-fu flex max-w-full items-center gap-3 rounded-lg border border-border bg-card py-2.5 pl-4 pr-2.5 font-mono text-sm text-neutral-300"
					style={{ animationDelay: "240ms" }}
				>
					<span aria-hidden className="select-none text-neutral-500">
						$
					</span>
					<code className="truncate">{INSTALL_COMMAND}</code>
					<span
						aria-hidden
						className="lp-blink h-4 w-2 flex-none bg-foreground"
					/>
					<button
						type="button"
						aria-label="Copy install command"
						className="flex size-8 flex-none items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-white/25 hover:bg-neutral-900 hover:text-foreground"
						onClick={() =>
							navigator.clipboard
								.writeText(INSTALL_COMMAND)
								.then(() => setIsCopied(true))
								.catch(() => setIsCopied(false))
						}
					>
						{isCopied ? (
							<Check className="size-4" />
						) : (
							<Copy className="size-4" />
						)}
					</button>
				</div>
			</div>

			<div
				className="lp-fu relative mx-auto max-w-[1200px] pb-24"
				style={{ animationDelay: "360ms" }}
			>
				<div className="overflow-hidden border border-border bg-card shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]">
					<div className="flex h-11 items-center gap-3 border-b border-border px-4">
						<div className="flex gap-1.5 sm:w-[118px]" aria-hidden>
							<span className="size-2.5 rounded-full bg-neutral-800" />
							<span className="size-2.5 rounded-full bg-neutral-800" />
							<span className="size-2.5 rounded-full bg-neutral-800" />
						</div>
						<div className="mx-auto hidden h-6 items-center truncate border border-border bg-background px-3 font-mono text-[11px] text-muted-foreground sm:flex">
							app.dokploy.com/projects/e-commerce
						</div>
						<HeroVideoDialog
							variant="button"
							animationStyle="top-in-bottom-out"
							videoSrc="https://www.youtube.com/embed/x2s_Y5ON-ms?si=i6gntgMmyPDLuPih"
						/>
					</div>
					<img
						src="/hero-dashboard.webp"
						alt="Dokploy dashboard showing a project with multiple running services"
						width={1920}
						height={1080}
						className="block w-full"
					/>
				</div>
			</div>
		</section>
	);
}
