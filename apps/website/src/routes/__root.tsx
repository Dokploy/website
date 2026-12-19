import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NotFound } from "@/components/NotFound";
import { ThirdPartyScripts } from "@/components/analitycs/third-party-scripts";
import { notFoundHead } from "@/lib/seo";
import interLatin from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import lexendLatin from "@fontsource-variable/lexend/files/lexend-latin-wght-normal.woff2?url";
import {
	HeadContent,
	Outlet,
	Scripts,
	createRootRoute,
	isNotFound,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import photoViewCss from "react-photo-view/dist/react-photo-view.css?url";
import fontsCss from "../../styles/fonts.css?url";
import tailwindCss from "../../styles/tailwind.css?url";

export const Route = createRootRoute({
	head: ({ matches }) => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			// Every page route sets its own title/description/social tags.
			// 404s (unknown URL, or a route that threw notFound()) get the
			// site defaults plus noindex, like Next's not-found page.
			...(matches.length <= 1 ||
			matches.some((m) => m.status === "notFound" || isNotFound(m.error))
				? notFoundHead().meta
				: []),
		],
		links: [
			{
				rel: "preload",
				href: interLatin,
				as: "font",
				type: "font/woff2",
				crossOrigin: "anonymous",
			},
			{
				rel: "preload",
				href: lexendLatin,
				as: "font",
				type: "font/woff2",
				crossOrigin: "anonymous",
			},
			{ rel: "stylesheet", href: fontsCss },
			{ rel: "stylesheet", href: tailwindCss },
			{ rel: "stylesheet", href: photoViewCss },
			{ rel: "icon", href: "/icon.svg" },
			{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
		],
	}),
	shellComponent: RootDocument,
	component: Outlet,
	notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html lang="en" className="h-full scroll-smooth antialiased">
			<head>
				<HeadContent />
			</head>
			<body className="bg-background">
				<div className="flex h-full flex-col">
					<Header />
					{children}
					<Footer />
				</div>
				<ThirdPartyScripts />
				<Scripts />
			</body>
		</html>
	);
}
