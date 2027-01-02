import { PageShell } from "./page/Frame";
import { H1 } from "./page/Section";
import { Button } from "./ui/button";
import Link from "./ui/link";

export function NotFound() {
	return (
		<PageShell>
			<div className="flex min-h-[calc(100svh-56px)] flex-col items-center justify-center px-5 py-24 text-center">
				<p className="text-sm font-medium text-muted-foreground">404</p>
				<h1 className={`${H1} mt-4`}>This page could not be found.</h1>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<Button asChild>
						<Link href="/">Go to the home page</Link>
					</Button>
					<Button asChild variant="outline">
						<Link href="https://docs.dokploy.com" target="_blank">
							Read the docs
						</Link>
					</Button>
				</div>
			</div>
		</PageShell>
	);
}
