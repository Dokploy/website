"use client";
import { Check, ChevronRight, Copy } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HeroBackdrop } from "./HeroBackdrop";
import { Button } from "./ui/button";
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
		<section className="relative overflow-hidden bg-background">
			<div className="absolute inset-x-0 top-0 h-[820px]">
				<HeroBackdrop />
			</div>
			<div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pb-16 pt-20 text-center sm:pt-28 lg:pt-36">
				<a
					href="https://app.dokploy.com/register"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Dokploy Cloud now includes managed servers"
					className="hero-in group mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 py-1 pl-1 pr-3 text-[13px] text-muted-foreground backdrop-blur-md transition-colors hover:border-input hover:text-foreground"
				>
					<span className="rounded-full border border-border bg-background px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-foreground">
						New
					</span>
					Dokploy Cloud with the server included
					<ChevronRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
				</a>

				<h1
					className="hero-in mx-auto max-w-4xl text-balance text-5xl font-semibold tracking-[-0.045em] text-muted-foreground sm:text-7xl"
					style={{ animationDelay: "60ms" }}
				>
					Simplify{" "}
					<span className="text-foreground">Application and Database</span>{" "}
					Deployments
				</h1>

				<p
					className="hero-in mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground"
					style={{ animationDelay: "120ms" }}
				>
					Manage containerized deployments and AI-built apps across multiple
					servers with ease, thanks to our all-in-one platform for developers.
				</p>

				<div
					className="hero-in mt-10 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
					style={{ animationDelay: "180ms" }}
				>
					<Button size="lg" className="w-full sm:w-auto" asChild>
						<Link
							href="https://app.dokploy.com/register"
							aria-label="Get Started with Dokploy"
							target="_blank"
							className="group"
						>
							Get Started
							<ChevronRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
						</Link>
					</Button>
					<Button
						size="lg"
						variant="outline"
						className="w-full bg-background/60 backdrop-blur-md sm:w-auto"
						asChild
					>
						<Link href="/contact" aria-label="Contact Us">
							Contact Us
						</Link>
					</Button>
				</div>

				<div
					className="hero-in mt-6 flex max-w-full items-center gap-3 rounded-lg border border-border bg-card/85 py-1.5 pl-3.5 pr-1.5 font-mono text-[13px] text-muted-foreground backdrop-blur-md"
					style={{ animationDelay: "240ms" }}
				>
					<span aria-hidden className="select-none text-muted-foreground/50">
						$
					</span>
					<code className="truncate text-foreground">{INSTALL_COMMAND}</code>
					<button
						type="button"
						aria-label="Copy install command"
						className="flex size-7 flex-none items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
						onClick={() =>
							navigator.clipboard
								.writeText(INSTALL_COMMAND)
								.then(() => setIsCopied(true))
								.catch(() => setIsCopied(false))
						}
					>
						{isCopied ? (
							<Check className="size-3.5" />
						) : (
							<Copy className="size-3.5" />
						)}
					</button>
				</div>
			</div>

			<div
				className="hero-in relative mx-auto max-w-5xl px-4 pb-24"
				style={{ animationDelay: "320ms" }}
			>
				<div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]">
					<div className="flex h-10 items-center gap-3 border-b border-border px-3">
						<div className="flex gap-1.5" aria-hidden>
							<span className="size-2.5 rounded-full bg-border" />
							<span className="size-2.5 rounded-full bg-border" />
							<span className="size-2.5 rounded-full bg-border" />
						</div>
						<div className="mx-auto flex h-6 items-center rounded-md border border-border bg-background px-3 text-[11px] text-muted-foreground">
							app.dokploy.com
						</div>
						<div className="w-[42px]" aria-hidden />
					</div>
					<HeroVideoDialog
						className="block w-full"
						animationStyle="top-in-bottom-out"
						videoSrc="https://www.youtube.com/embed/x2s_Y5ON-ms?si=i6gntgMmyPDLuPih"
						thumbnailSrc="/banner.webp"
						thumbnailAlt="Hero Video"
					/>
				</div>
			</div>
		</section>
	);
}
