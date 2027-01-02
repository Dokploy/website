"use client";

import Link from "@/components/ui/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { type JSX, type SVGProps, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import GithubStars from "./GithubStars";
import { trackGAEvent } from "./analitycs";
import { Frame, INSET } from "./page/Frame";
import { Logo } from "./shared/Logo";
import { Button } from "./ui/button";
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from "./ui/navigation-menu";

type MobileLink = { href: string; label: string; external?: boolean };

const MOBILE_GROUPS: { title: string; links: MobileLink[] }[] = [
	{
		title: "Features",
		links: [
			{
				href: "/features/application-deployment-platform",
				label: "Application Deployment",
			},
			{ href: "/features/database-management-tool", label: "Databases" },
			{
				href: "/features/application-management-software",
				label: "Application Management",
			},
			{ href: "/features/container-server-monitoring", label: "Monitoring" },
			{ href: "/features/security", label: "Security" },
			{ href: "/sandbox-software", label: "Sandbox Software" },
			{ href: "/deploy-ai", label: "AI Deployment" },
		],
	},
	{
		title: "Solutions",
		links: [
			{ href: "/enterprise", label: "Enterprise" },
			{ href: "/self-hosted-paas", label: "Self-Hosted" },
			{ href: "/partners", label: "Partners" },
			{ href: "/industries", label: "Industries" },
			{ href: "/industries/higher-education", label: "Education" },
		],
	},
	{
		title: "Resources",
		links: [
			{ href: "/comparison", label: "Dokploy vs." },
			{ href: "/#faqs", label: "FAQ" },
			{ href: "/contact", label: "Contact" },
		],
	},
];

const MOBILE_PRIMARY: MobileLink[] = [
	{ href: "/pricing", label: "Pricing" },
	{
		href: "https://docs.dokploy.com/docs/core",
		label: "Docs",
		external: true,
	},
	{ href: "/templates", label: "Templates" },
	{ href: "/blog", label: "Blog" },
];

const track = (href: string) =>
	trackGAEvent({
		action: "Nav Link Clicked",
		category: "Navigation",
		label: href,
	});

function MobileNavIcon({ open }: { open: boolean }) {
	return (
		<svg
			aria-hidden="true"
			className="h-3.5 w-3.5 overflow-visible stroke-muted-foreground"
			fill="none"
			strokeWidth={2}
			strokeLinecap="round"
		>
			<path
				d="M0 1H14M0 7H14M0 13H14"
				className={cn("origin-center transition", open && "scale-90 opacity-0")}
			/>
			<path
				d="M2 2L12 12M12 2L2 12"
				className={cn(
					"origin-center transition",
					!open && "scale-90 opacity-0",
				)}
			/>
		</svg>
	);
}

function MobileNavigation() {
	const [open, setOpen] = useState(false);
	const [section, setSection] = useState<string | null>(null);
	const close = () => setOpen(false);

	useEffect(() => {
		if (!open) return;
		document.body.style.overflow = "hidden";
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
		// Close when the viewport grows past the mobile breakpoint.
		const mq = window.matchMedia("(min-width: 1024px)");
		const onMq = () => mq.matches && setOpen(false);
		window.addEventListener("keydown", onKey);
		mq.addEventListener("change", onMq);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKey);
			mq.removeEventListener("change", onMq);
		};
	}, [open]);

	const linkProps = (l: MobileLink) => ({
		href: l.href,
		target: l.external ? "_blank" : undefined,
		rel: l.external ? "noopener noreferrer" : undefined,
		onClick: () => {
			track(l.href);
			close();
		},
	});

	return (
		<>
			<button
				type="button"
				onClick={() => setOpen((o) => !o)}
				className="relative z-10 flex h-8 w-8 items-center justify-center"
				aria-label={open ? "Close menu" : "Open menu"}
				aria-expanded={open}
				aria-controls="mobile-nav"
			>
				<MobileNavIcon open={open} />
			</button>
			{open &&
				createPortal(
					<div
						id="mobile-nav"
						className="fixed inset-0 z-40 flex flex-col bg-background pt-[57px] animate-in fade-in-0 slide-in-from-top-2 duration-150 lg:hidden"
					>
						<nav className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-2 sm:px-12">
							<ul className="divide-y divide-border">
								{MOBILE_PRIMARY.map((l) => (
									<li key={l.href}>
										<Link
											{...linkProps(l)}
											className="flex items-center justify-between py-3.5 text-base text-foreground"
										>
											{l.label}
											{l.external && (
												<ArrowUpRight className="size-4 text-muted-foreground" />
											)}
										</Link>
									</li>
								))}
								{MOBILE_GROUPS.map((g) => {
									const expanded = section === g.title;
									return (
										<li key={g.title}>
											<button
												type="button"
												onClick={() => setSection(expanded ? null : g.title)}
												aria-expanded={expanded}
												className="flex w-full items-center justify-between py-3.5 text-left text-base text-foreground"
											>
												{g.title}
												<ChevronDown
													className={cn(
														"size-4 text-muted-foreground transition-transform duration-200",
														expanded && "rotate-180",
													)}
												/>
											</button>
											{expanded && (
												<ul className="-mt-1 grid gap-0.5 pb-3">
													{g.links.map((l) => (
														<li key={l.href}>
															<Link
																{...linkProps(l)}
																className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
															>
																{l.label}
															</Link>
														</li>
													))}
												</ul>
											)}
										</li>
									);
								})}
							</ul>
						</nav>
						<div className="grid grid-cols-2 gap-2 border-t border-border bg-background px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-12">
							<Button variant="outline" className="h-10 rounded-lg" asChild>
								<Link
									href="https://app.dokploy.com/"
									target="_blank"
									onClick={() => {
										track("https://app.dokploy.com/");
										close();
									}}
								>
									Sign In
								</Link>
							</Button>
							<Button className="h-10 rounded-lg" asChild>
								<Link
									href="https://app.dokploy.com/register"
									target="_blank"
									onClick={() => {
										track("https://app.dokploy.com/register");
										close();
									}}
								>
									Sign Up
									<ChevronRight className="size-3.5" />
								</Link>
							</Button>
						</div>
					</div>,
					document.body,
				)}
		</>
	);
}

function ListItem({
	className,
	title,
	href,
	target,
	children,
}: {
	className?: string;
	title: string;
	href: string;
	target?: string;
	children?: React.ReactNode;
}) {
	return (
		<li>
			<NavigationMenuLink asChild>
				<Link
					href={href}
					target={target}
					onClick={() =>
						trackGAEvent({
							action: "Nav Link Clicked",
							category: "Navigation",
							label: href,
						})
					}
					className={cn(
						"block select-none space-y-1 rounded-lg px-3 py-2.5 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
						className,
					)}
				>
					<div className="text-[13px] font-medium leading-none text-foreground">
						{title}
					</div>
					{children && (
						<p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
							{children}
						</p>
					)}
				</Link>
			</NavigationMenuLink>
		</li>
	);
}

export function Header() {
	return (
		<header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
			<Frame>
				<nav
					className={cn(
						"relative z-50 flex h-14 items-center justify-between",
						INSET,
					)}
				>
					<div className="flex items-center lg:gap-x-6">
						<Link
							href="/"
							aria-label="Home"
							className="flex items-center gap-2 text-foreground"
						>
							<Logo className="size-7" />
							<span className="text-[15px] font-semibold tracking-[-0.02em]">
								Dokploy
							</span>
						</Link>
						<span
							aria-hidden
							className="text-lg text-muted-foreground/30 max-lg:hidden"
						>
							/
						</span>
						<div className="hidden lg:flex">
							<NavigationMenu>
								<NavigationMenuList>
									<NavigationMenuItem>
										<NavigationMenuTrigger>Features</NavigationMenuTrigger>
										<NavigationMenuContent>
											<ul className="grid w-[280px] gap-0.5 p-1.5">
												<ListItem
													href="/features/application-deployment-platform"
													title="Application Deployment"
												>
													Deploy and manage applications with ease
												</ListItem>
												<ListItem
													href="/features/database-management-tool"
													title="Databases"
												>
													Manage your databases effortlessly
												</ListItem>
												<ListItem
													href="/features/application-management-software"
													title="Application Management"
												>
													Monitor and control your applications
												</ListItem>
												<ListItem
													href="/features/container-server-monitoring"
													title="Monitoring"
												>
													Keep your systems running
												</ListItem>
												<ListItem href="/features/security" title="Security">
													Access control, SSO, RBAC, and audit logs
												</ListItem>
												<ListItem
													href="/sandbox-software"
													title="Sandbox Software"
												>
													Run AI code in isolated sandboxes
												</ListItem>
												<ListItem href="/deploy-ai" title="AI Deployment">
													Empower your team to deploy AI-built apps
												</ListItem>
											</ul>
										</NavigationMenuContent>
									</NavigationMenuItem>

									<NavigationMenuItem>
										<NavigationMenuLink
											asChild
											className={navigationMenuTriggerStyle()}
										>
											<Link
												href="/pricing"
												onClick={() =>
													trackGAEvent({
														action: "Nav Link Clicked",
														category: "Navigation",
														label: "/pricing",
													})
												}
											>
												Pricing
											</Link>
										</NavigationMenuLink>
									</NavigationMenuItem>

									<NavigationMenuItem>
										<NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
										<NavigationMenuContent>
											<ul className="grid w-[280px] gap-0.5 p-1.5">
												<ListItem href="/enterprise" title="Enterprise">
													Enterprise-grade deployment platform
												</ListItem>
												<ListItem href="/partners" title="Partners">
													Partner program and integrations
												</ListItem>
												<ListItem href="/self-hosted-paas" title="Self-Hosted">
													Self-hosted PaaS built for developers
												</ListItem>
												<ListItem href="/industries" title="Industries">
													Deployment solutions by industry
												</ListItem>
												<ListItem
													href="/industries/higher-education"
													title="Education"
												>
													How Dokploy supports universities and colleges
												</ListItem>
											</ul>
										</NavigationMenuContent>
									</NavigationMenuItem>

									<NavigationMenuItem>
										<NavigationMenuLink
											asChild
											className={navigationMenuTriggerStyle()}
										>
											<Link
												href="https://docs.dokploy.com/docs/core"
												target="_blank"
												onClick={() =>
													trackGAEvent({
														action: "Nav Link Clicked",
														category: "Navigation",
														label: "https://docs.dokploy.com/docs/core",
													})
												}
											>
												Docs
											</Link>
										</NavigationMenuLink>
									</NavigationMenuItem>

									<NavigationMenuItem>
										<NavigationMenuTrigger>Resources</NavigationMenuTrigger>
										<NavigationMenuContent>
											<ul className="grid w-[280px] gap-0.5 p-1.5">
												<ListItem href="/templates" title="Templates">
													Ready-to-deploy templates
												</ListItem>
												<ListItem href="/comparison" title="Dokploy vs.">
													Compare Dokploy to alternatives
												</ListItem>
												<ListItem href="/blog" title="Blog">
													Latest news and updates
												</ListItem>
												<ListItem href="/#faqs" title="FAQ">
													Frequently asked questions
												</ListItem>
											</ul>
										</NavigationMenuContent>
									</NavigationMenuItem>
								</NavigationMenuList>
							</NavigationMenu>
						</div>
					</div>
					<div className="flex items-center gap-x-1.5">
						<Button
							variant="ghost"
							size="icon"
							className="size-8 text-muted-foreground hover:text-foreground"
							asChild
						>
							<Link
								href="https://discord.gg/2tBnJ3jDJc"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Join Dokploy on Discord"
							>
								<svg
									aria-hidden="true"
									className="size-4 fill-current"
									viewBox="0 0 24 24"
								>
									<path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
								</svg>
							</Link>
						</Button>
						<GithubStars className="mr-1 max-xl:gap-1.5 max-xl:px-2" />
						<span
							aria-hidden
							className="mx-1 h-5 w-px bg-border max-xl:hidden"
						/>

						<Button
							variant="ghost"
							size="sm"
							className="text-muted-foreground hover:text-foreground max-xl:hidden"
							asChild
						>
							<Link
								href="https://app.dokploy.com/"
								aria-label="Sign In Dokploy Cloud"
								target="_blank"
							>
								Sign In
							</Link>
						</Button>

						<Button
							variant="outline"
							size="sm"
							className="max-lg:hidden"
							asChild
						>
							<Link
								href="/contact"
								onClick={() => {
									trackGAEvent({
										action: "Contact Button Clicked",
										category: "Contact",
										label: "Header",
									});
								}}
							>
								Contact
							</Link>
						</Button>

						<Button size="sm" className="ml-1 max-lg:hidden" asChild>
							<Link
								href="https://app.dokploy.com/register"
								aria-label="Sign Up Dokploy Cloud"
								target="_blank"
							>
								<span className="group flex items-center gap-1">
									Sign Up
									<ChevronRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
								</span>
							</Link>
						</Button>
						<div className="-mr-1 lg:hidden">
							<MobileNavigation />
						</div>
					</div>
				</nav>
			</Frame>
		</header>
	);
}
