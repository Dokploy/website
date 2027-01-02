import { Logo } from "@/components/Logo";
import { navLinks } from "@/components/NavLinks";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function baseOptions(): BaseLayoutProps {
	return {
		nav: {
			title: (
				<span className="flex items-center gap-2 text-fd-foreground">
					<Logo className="size-7" />
					<span className="text-[15px] font-semibold tracking-[-0.02em]">
						Dokploy{" "}
						<span className="font-normal text-fd-muted-foreground">Docs</span>
					</span>
				</span>
			),
			url: "/docs/core",
		},
		links: navLinks,
		// the docs follow the website: dark only
		themeSwitch: { enabled: false },
	};
}
