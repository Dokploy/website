import { HeroBackdrop } from "@/components/HeroBackdrop";

// Same copy as Next's default 404 (next/error), styled to match the site.
export default function NotFound() {
	return (
		<section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-background py-24 sm:py-32">
			<div className="absolute inset-0">
				<HeroBackdrop />
			</div>
			<div className="relative flex items-center gap-5 px-4">
				<h1 className="text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
					404
				</h1>
				<span aria-hidden className="h-12 w-px bg-border" />
				<h2 className="text-base text-muted-foreground">
					This page could not be found.
				</h2>
			</div>
		</section>
	);
}
