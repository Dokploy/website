import SearchDialog from "@/components/SearchDialog";
import { gaId, siteDescription, siteTitle } from "@/lib/shared";
import appCss from "@/styles/app.css?url";
import {
	HeadContent,
	Outlet,
	Scripts,
	createRootRoute,
} from "@tanstack/react-router";
import { RootProvider } from "fumadocs-ui/provider/tanstack";
import type { ReactNode } from "react";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: siteTitle },
			{ name: "description", content: siteDescription },
			{ name: "author", content: "Dokploy Team" },
			{
				name: "keywords",
				content: "dokploy,deployment,docker,hosting,devops,open source",
			},
			{ property: "og:title", content: siteTitle },
			{
				property: "og:description",
				content: "Open Source Alternative to Vercel, Netlify and Heroku",
			},
			{ property: "og:type", content: "website" },
			{ name: "twitter:card", content: "summary" },
			{ name: "twitter:title", content: siteTitle },
			{
				name: "twitter:description",
				content: "Open Source Alternative to Vercel, Netlify and Heroku",
			},
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{
				rel: "icon",
				href: "/favicon.ico",
				sizes: "48x48",
				type: "image/x-icon",
			},
			{ rel: "icon", href: "/icon.svg", sizes: "any", type: "image/svg+xml" },
		],
		scripts: [
			{
				src: `https://www.googletagmanager.com/gtag/js?id=${gaId}`,
				async: true,
			},
			{
				children: `window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`,
			},
		],
	}),
	component: RootComponent,
});

function RootComponent() {
	return (
		<RootDocument>
			<Outlet />
		</RootDocument>
	);
}

function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html lang="en" className="dark" suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body className="flex min-h-screen flex-col bg-fd-background antialiased">
				<RootProvider
					search={{ SearchDialog }}
					// dark only, like the website
					theme={{
						forcedTheme: "dark",
						defaultTheme: "dark",
						enableSystem: false,
					}}
				>
					{children}
				</RootProvider>
				<Scripts />
			</body>
		</html>
	);
}
