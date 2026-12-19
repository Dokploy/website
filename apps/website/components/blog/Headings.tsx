"use client";

import { useNavigate } from "@tanstack/react-router";
import type { DetailedHTMLProps, HTMLAttributes } from "react";
import slugify from "slugify";

type HeadingProps = DetailedHTMLProps<
	HTMLAttributes<HTMLHeadingElement>,
	HTMLHeadingElement
>;

function LinkIcon() {
	return (
		<svg
			className="ml-2 inline-block size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
			fill="none"
			viewBox="0 0 24 24"
			stroke="currentColor"
		>
			<path
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth={2}
				d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
			/>
		</svg>
	);
}

export function H1({ children, ...props }: HeadingProps) {
	const navigate = useNavigate();
	const id = slugify(children?.toString() || "", {
		lower: true,
		strict: true,
	});
	const handleClick = () => {
		navigate({ to: ".", hash: id });
	};
	return (
		<h1
			id={id}
			onClick={handleClick}
			className="group mb-4 mt-10 cursor-pointer scroll-mt-24 text-2xl font-semibold tracking-[-0.035em] text-foreground md:text-3xl"
			{...props}
		>
			{children}
			<LinkIcon />
		</h1>
	);
}

export function H2({ children, ...props }: HeadingProps) {
	const navigate = useNavigate();
	const id = slugify(children?.toString() || "", {
		lower: true,
		strict: true,
	});
	const handleClick = () => {
		navigate({ to: ".", hash: id });
	};
	return (
		<h2
			id={id}
			onClick={handleClick}
			className="group mb-5 mt-16 cursor-pointer scroll-mt-24 border-t border-[#1a1a1a] pt-10 text-[28px] font-medium leading-tight tracking-[-0.035em] text-foreground first:mt-0 first:border-t-0 first:pt-0"
			{...props}
		>
			{children}
			<LinkIcon />
		</h2>
	);
}

export function H3({ children, ...props }: HeadingProps) {
	const navigate = useNavigate();
	const id = slugify(children?.toString() || "", {
		lower: true,
		strict: true,
	});
	const handleClick = () => {
		navigate({ to: ".", hash: id });
	};
	return (
		<h3
			id={id}
			onClick={handleClick}
			className="group mb-3 mt-10 cursor-pointer scroll-mt-24 text-xl font-medium tracking-[-0.025em] text-foreground"
			{...props}
		>
			{children}
			<LinkIcon />
		</h3>
	);
}
