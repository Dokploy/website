import { Button, type ButtonProps } from "@/components/ui/button";
import Link from "@/components/ui/link";
import type { ReactNode } from "react";

const OWN_HOST = /^https:\/\/([\w-]+\.)*dokploy\.com(\/|$)/;

export const externalProps = (href: string) =>
	/^https?:/.test(href)
		? {
				target: "_blank",
				rel: OWN_HOST.test(href) ? "noopener" : "noopener noreferrer",
			}
		: undefined;

export function Action({
	href,
	label,
	variant,
	size = "lg",
	children,
}: {
	href: string;
	label?: string;
	variant?: ButtonProps["variant"];
	size?: ButtonProps["size"];
	children: ReactNode;
}) {
	return (
		<Button variant={variant} size={size} asChild>
			<Link href={href} aria-label={label} {...externalProps(href)}>
				{children}
			</Link>
		</Button>
	);
}
