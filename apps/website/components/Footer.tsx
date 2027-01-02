"use client";

import Link from "@/components/ui/link";
import { cn } from "@/lib/utils";
import type { FocusEvent } from "react";
import { NavLink } from "./NavLink";
import { InstallCommand } from "./page/InstallCommand";
import { Logo } from "./shared/Logo";

type FooterLink = { href: string; label: string; external?: boolean };

const footerSections: { title: string; links: FooterLink[] }[] = [
	{
		title: "Product",
		links: [
			{
				href: "/features/application-deployment-platform",
				label: "Application Deployment",
			},
			{ href: "/features/database-management-tool", label: "Databases" },
			{ href: "/features/container-server-monitoring", label: "Monitoring" },
			{ href: "/templates", label: "Templates" },
			{ href: "/pricing", label: "Pricing" },
		],
	},
	{
		title: "Enterprise",
		links: [
			{ href: "/features/security", label: "Security" },
			{ href: "/features/role-based-access-control", label: "RBAC" },
			{ href: "/features/single-sign-on", label: "SSO" },
			{ href: "/features/audit-logs", label: "Audit Logs" },
			{ href: "/features/white-labeling", label: "White Labeling" },
		],
	},
	{
		title: "Compare",
		links: [
			{ href: "/dokploy-vs-coolify", label: "Dokploy vs. Coolify" },
			{ href: "/dokploy-vs-portainer", label: "Dokploy vs. Portainer" },
			{ href: "/dokploy-vs-caprover", label: "Dokploy vs. CapRover" },
			{ href: "/dokploy-vs-vercel", label: "Dokploy vs. Vercel" },
			{ href: "/comparison", label: "All comparisons" },
		],
	},
	{
		title: "Company",
		links: [
			{ href: "/blog", label: "Blog" },
			{ href: "/jobs", label: "Careers" },
			{ href: "/partners", label: "Partners" },
			{ href: "/contact", label: "Contact" },
		],
	},
	{
		title: "Solutions",
		links: [
			{ href: "/enterprise", label: "Dokploy Enterprise" },
			{ href: "/self-hosted-paas", label: "Self-Hosted PaaS" },
			{ href: "/deploy-ai", label: "Deploy AI" },
			{ href: "/sandbox-software", label: "Sandbox Software" },
		],
	},
	{
		title: "Industries",
		links: [
			{ href: "/industries/finance-banking", label: "Finance & Banking" },
			{ href: "/industries/healthcare", label: "Healthcare" },
			{ href: "/industries/government", label: "Government" },
			{ href: "/industries", label: "All industries" },
		],
	},
	{
		title: "Resources",
		links: [
			{
				href: "https://docs.dokploy.com/docs/core",
				label: "Documentation",
				external: true,
			},
			{
				href: "https://docs.dokploy.com/docs/api",
				label: "API Reference",
				external: true,
			},
			{
				href: "https://github.com/Dokploy/dokploy/releases",
				label: "Release Notes",
				external: true,
			},
			{ href: "/#faqs", label: "FAQ" },
		],
	},
	{
		title: "Legal",
		links: [
			{ href: "/terms-of-service", label: "Terms of Service" },
			{ href: "/privacy", label: "Privacy Policy" },
			{ href: "/security", label: "Security Policy" },
		],
	},
];

const socials = [
	{
		href: "https://github.com/dokploy/dokploy",
		label: "Dokploy on GitHub",
		viewBox: "0 0 24 24",
		path: "M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943",
	},
	{
		href: "https://discord.gg/2tBnJ3jDJc",
		label: "Join Dokploy on Discord",
		viewBox: "0 0 24 24",
		path: "M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z",
	},
	{
		href: "https://x.com/getdokploy",
		label: "Dokploy on X (Twitter)",
		viewBox: "0 0 512 512",
		path: "M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z",
	},
];

const revealOnFocus = (e: FocusEvent<HTMLElement>) => {
	if (
		e.target.matches(":focus-visible") &&
		getComputedStyle(e.currentTarget).position === "sticky"
	) {
		window.scrollTo({ top: document.documentElement.scrollHeight });
	}
};

export function Footer() {
	return (
		<footer className="footer-reveal bg-sidebar" onFocus={revealOnFocus}>
			<div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 border-border sm:border-x xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
					<div className="flex flex-col items-start gap-5 border-b border-border bg-[radial-gradient(60%_80%_at_15%_0%,hsl(var(--foreground)/0.07),transparent)] px-5 py-6 sm:px-6 lg:px-8 lg:py-8 xl:border-b-0 xl:border-r">
						<div className="flex w-full items-center justify-center gap-3 xl:flex-col xl:items-start xl:gap-5">
							<Link
								href="/"
								aria-label="Dokploy - Home"
								className="flex flex-none items-center gap-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								<Logo className="size-7" />
								<span className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">
									Dokploy
								</span>
							</Link>
							<p className="max-w-xs text-sm leading-relaxed text-muted-foreground max-sm:text-balance max-xl:border-l max-xl:border-border max-xl:pl-3 max-sm:text-[clamp(12px,3.3vw,14px)] max-xl:leading-5">
								Deploy your applications with ease
							</p>
						</div>
						<div className="w-full sm:max-xl:flex sm:max-xl:items-center sm:max-xl:justify-center sm:max-xl:gap-4 xl:mt-auto xl:max-w-sm">
							<p className="mb-2.5 text-[13px] font-medium text-foreground max-sm:text-center sm:max-xl:mb-0">
								Install on your server
							</p>
							<div className="max-xl:mx-auto max-xl:max-w-[350px] sm:max-xl:mx-0 sm:max-xl:w-[350px]">
								<InstallCommand compact />
							</div>
						</div>
					</div>

					<div className="grid grid-cols-2 md:grid-cols-4">
						{footerSections.map((section, i) => (
							<nav
								key={section.title}
								aria-label={section.title}
								className={cn(
									"border-border px-5 py-6 sm:px-6 lg:py-8",
									i % 2 === 1 && "border-l",
									i % 4 === 2 && "md:border-l",
									i < 6 && "border-b",
									i >= 4 && "md:border-b-0",
								)}
							>
								<h3 className="text-[13px] font-medium text-foreground">
									{section.title}
								</h3>
								<ul className="mt-4 space-y-2.5">
									{section.links.map((item) => (
										<li key={item.href}>
											<NavLink
												href={item.href}
												target={item.external ? "_blank" : undefined}
											>
												{item.label}
											</NavLink>
										</li>
									))}
								</ul>
							</nav>
						))}
					</div>
				</div>
			</div>
			<div className="border-t border-border">
				<div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-5 sm:gap-4 sm:px-12 lg:px-16">
					<p className="whitespace-nowrap text-[clamp(10px,3.35vw,13px)] text-muted-foreground">
						© {new Date().getFullYear()} Dokploy. All rights reserved.
					</p>
					<div className="-mr-2 flex flex-none items-center sm:gap-1">
						{socials.map((social) => (
							<Link
								key={social.href}
								href={social.href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={social.label}
								className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								<svg
									aria-hidden="true"
									className="size-4 fill-current"
									viewBox={social.viewBox}
								>
									<path d={social.path} />
								</svg>
							</Link>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
}
