import { baseOptions } from "@/lib/layout.shared";
import { Link, useMatch } from "@tanstack/react-router";
import { HomeLayout } from "fumadocs-ui/layouts/home";

export function NotFound() {
	// under /docs the docs layout (header + sidebar) is already rendered
	const inDocs = useMatch({ from: "/docs", shouldThrow: false });
	if (inDocs) return <NotFoundContent className="[grid-area:main]" />;

	return (
		<HomeLayout {...baseOptions()}>
			<NotFoundContent className="flex-1" />
		</HomeLayout>
	);
}

function NotFoundContent({ className }: { className?: string }) {
	return (
		<main
			className={`relative isolate flex flex-col items-center justify-center overflow-hidden px-4 py-32 text-center ${className ?? ""}`}
		>
			<div
				aria-hidden
				className="docs-stage absolute inset-0 -z-10 opacity-70 [mask-image:linear-gradient(#000,transparent)]"
			/>
			<p className="docs-eyebrow flex items-center gap-3">
				<span className="text-fd-foreground">404</span>
				<span aria-hidden className="h-px w-4 bg-fd-muted-foreground/50" />
				Not found
			</p>
			<h1 className="mt-5 text-balance text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
				This page could not be found
			</h1>
			<p className="mt-4 max-w-md text-pretty text-fd-muted-foreground">
				The page may have moved or never existed. Try the search, or head back
				to the docs.
			</p>
			<div className="mt-8 flex flex-wrap justify-center gap-3">
				<Link
					to="/docs/$"
					params={{ _splat: "core" }}
					className="inline-flex h-10 items-center rounded-lg bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
				>
					Back to docs
				</Link>
				<a
					href="https://dokploy.com"
					className="inline-flex h-10 items-center rounded-lg border border-fd-border bg-fd-card px-5 text-sm font-medium transition-colors hover:bg-fd-accent"
				>
					Go to website
				</a>
			</div>
		</main>
	);
}
