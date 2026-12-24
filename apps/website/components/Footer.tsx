"use client";

import Link from "@/components/ui/link";
import { Container } from "./Container";
import { NavLink } from "./NavLink";
import { Logo } from "./shared/Logo";

const footerSections = [
	{
		title: "Product",
		ariaLabel: "Product and features",
		links: [
			{ href: "/", label: "Home" },
			{ href: "/#features", label: "Features" },
			{ href: "/templates", label: "Templates" },
			{ href: "/pricing", label: "Pricing" },
			{
				href: "/features/application-deployment-platform",
				label: "Application Deployment Platform",
			},
			{
				href: "/features/database-management-tool",
				label: "Databases",
			},
			{ href: "/deploy-ai", label: "Deploy AI" },
			{ href: "/sandbox-software", label: "Sandbox Software" },
			{ href: "/self-hosted-paas", label: "Self-Hosted PaaS" },
			{ href: "/enterprise", label: "Enterprise" },
			{ href: "/contact", label: "Contact" },
		],
	},
	{
		title: "Enterprise Features",
		ariaLabel: "Enterprise features",
		links: [
			{
				href: "/features/security",
				label: "Security",
			},
			{
				href: "/features/role-based-access-control",
				label: "RBAC",
			},
			{
				href: "/features/single-sign-on",
				label: "SSO",
			},
			{
				href: "/features/audit-logs",
				label: "Audit Logs",
			},
			{
				href: "/features/white-labeling",
				label: "White Labeling",
			},
		],
	},
	{
		title: "Industries",
		ariaLabel: "Industry solutions",
		links: [
			{ href: "/industries/finance-banking", label: "Finance & Banking" },
			{ href: "/industries/agencies", label: "Agencies" },
			{ href: "/industries/healthcare", label: "Healthcare" },
			{ href: "/industries/government", label: "Government" },
			{ href: "/industries/manufacturing", label: "Manufacturing" },
			{ href: "/industries/pharmaceuticals", label: "Pharmaceuticals" },
			{ href: "/industries/higher-education", label: "Higher Education" },
		],
	},
	{
		title: "Compare & Learn",
		ariaLabel: "Comparisons and guides",
		links: [
			{
				href: "/dokploy-vs-coolify",
				label: "Dokploy vs. Coolify",
			},
			{
				href: "/dokploy-vs-portainer",
				label: "Dokploy vs. Portainer",
			},
			{
				href: "/dokploy-vs-caprover",
				label: "Dokploy vs. CapRover",
			},
			{
				href: "/dokploy-vs-dokku",
				label: "Dokploy vs. Dokku",
			},
			{
				href: "/dokploy-vs-render",
				label: "Dokploy vs. Render",
			},
			{
				href: "/dokploy-vs-railway",
				label: "Dokploy vs. Railway",
			},
			{
				href: "/dokploy-vs-vercel",
				label: "Dokploy vs. Vercel",
			},
			{
				href: "/dokploy-vs-easypanel",
				label: "Dokploy vs. Easypanel",
			},
			{ href: "/blog", label: "Blog" },
			{
				href: "https://docs.dokploy.com/docs/core",
				label: "Documentation",
				external: true,
			},
		],
	},
	{
		title: "Company",
		ariaLabel: "Company",
		links: [
			{ href: "/jobs", label: "Careers" },
			{ href: "/terms-of-service", label: "Terms of Service" },
			{ href: "/privacy", label: "Privacy Policy" },
			{ href: "/security", label: "Security" },
		],
	},
] as const;

export function Footer() {
	return (
		<footer className="border-t border-border bg-background" role="contentinfo">
			<Container>
				<div className="grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_3fr]">
					{/* Logo + name + tagline */}
					<div className="flex flex-col items-start gap-2">
						<Link
							href="/"
							aria-label="Dokploy - Home"
							className="flex items-center gap-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							<Logo className="size-7" />
							<span className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">
								Dokploy
							</span>
						</Link>
						<span className="text-[13px] text-muted-foreground">
							Deploy your applications with ease
						</span>
					</div>

					{/* Link columns - SEO-friendly grouping */}
					<div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
						{footerSections.map((section) => (
							<nav
								key={section.title}
								aria-label={section.ariaLabel}
								className="flex flex-col"
							>
								<h3 className="app-label">{section.title}</h3>
								<ul className="mt-4 space-y-2.5">
									{section.links.map((item) => (
										<li key={item.href + item.label}>
											{"external" in item && item.external ? (
												<NavLink href={item.href} target="_blank">
													{item.label}
												</NavLink>
											) : (
												<NavLink href={item.href}>{item.label}</NavLink>
											)}
										</li>
									))}
								</ul>
							</nav>
						))}
					</div>
				</div>

				{/* Bottom bar: social + copyright */}
				<div className="flex flex-col items-center gap-6 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
					<p className="order-2 text-[13px] text-muted-foreground sm:order-1">
						© {new Date().getFullYear()} Dokploy. All rights reserved.
					</p>
					<div
						className="order-1 flex items-center gap-1 sm:order-2"
						aria-label="Social links"
					>
						<Link
							href="https://x.com/getdokploy"
							target="_blank"
							rel="noopener noreferrer"
							className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							aria-label="Dokploy on X (Twitter)"
						>
							<svg
								stroke="currentColor"
								fill="currentColor"
								strokeWidth="0"
								viewBox="0 0 512 512"
								xmlns="http://www.w3.org/2000/svg"
								className="size-4"
							>
								<path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
							</svg>
						</Link>
						<Link
							href="https://discord.gg/2tBnJ3jDJc"
							target="_blank"
							rel="noopener noreferrer"
							className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
						<Link
							href="https://github.com/dokploy/dokploy"
							target="_blank"
							rel="noopener noreferrer"
							className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							aria-label="Dokploy on GitHub"
						>
							<svg
								aria-hidden="true"
								className="size-4 fill-current"
								viewBox="0 0 24 24"
							>
								<path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" />
							</svg>
						</Link>
					</div>
				</div>
			</Container>
		</footer>
	);
}
