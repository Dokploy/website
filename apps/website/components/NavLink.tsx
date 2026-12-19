"use client";

import Link from "@/components/ui/link";
import { trackGAEvent } from "./analitycs";

export function NavLink({
	href,
	children,
	target,
}: {
	href: string;
	children: React.ReactNode;
	target?: string;
}) {
	return (
		<div>
			<Link
				href={href}
				onClick={() =>
					trackGAEvent({
						action: "Nav Link Clicked",
						category: "Navigation",
						label: href,
					})
				}
				target={target}
				className="inline-block text-[13px] text-muted-foreground transition-colors hover:text-foreground"
			>
				{children}
			</Link>
		</div>
	);
}
