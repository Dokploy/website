"use client";

import { useDebounce } from "@/lib/hooks/use-debounce";
import { useRouter } from "@tanstack/react-router";
import clsx from "clsx";
import { Search } from "lucide-react";
import { useCallback, useState, useTransition } from "react";

interface Tag {
	id: string;
	name: string;
	slug: string;
}

interface SearchAndFilterProps {
	tags: Tag[];
	initialSearch: string;
	initialTag: string;
	searchPlaceholder: string;
	allTagsText: string;
}

const ALL_TAGS_VALUE = "all";

export function SearchAndFilter({
	tags,
	initialSearch,
	initialTag,
	searchPlaceholder,
	allTagsText,
}: SearchAndFilterProps) {
	const router = useRouter();
	const [isPending, startTransition] = useTransition();

	const [activeTag, setActiveTag] = useState(initialTag || ALL_TAGS_VALUE);

	const handleTagChange = (value: string) => {
		setActiveTag(value);
		const searchParams = new URLSearchParams(window.location.search);
		if (value && value !== ALL_TAGS_VALUE) {
			searchParams.set("tag", value);
		} else {
			searchParams.delete("tag");
		}
		startTransition(() => {
			router.navigate({ href: `${window.location.pathname}?${searchParams}` });
		});
	};

	const debouncedCallback = useDebounce((value: string) => {
		const searchParams = new URLSearchParams(window.location.search);
		if (value) {
			searchParams.set("search", value);
		} else {
			searchParams.delete("search");
		}
		startTransition(() => {
			router.navigate({ href: `${window.location.pathname}?${searchParams}` });
		});
	}, 300);

	const handleSearch = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			debouncedCallback(e.target.value);
		},
		[debouncedCallback],
	);

	const chip = (value: string, label: string) => {
		const on = activeTag === value;
		return (
			<button
				key={value}
				type="button"
				aria-pressed={on}
				onClick={() => handleTagChange(value)}
				className={clsx(
					"h-8 flex-none border px-3 font-mono text-xs transition-colors",
					on
						? "border-[#444] bg-[#111] text-foreground"
						: "border-[#262626] text-muted-foreground hover:border-[#3a3a3a] hover:text-neutral-200",
				)}
			>
				{label}
			</button>
		);
	};

	return (
		<div
			className={clsx(
				"mb-8 flex flex-col gap-3 transition-opacity",
				isPending && "opacity-70",
			)}
		>
			<div className="relative">
				<div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
					<Search className="size-4 text-muted-foreground" />
				</div>
				<input
					type="text"
					defaultValue={initialSearch}
					onChange={handleSearch}
					placeholder={searchPlaceholder}
					aria-label={searchPlaceholder}
					className="h-11 w-full border border-[#262626] bg-[#050505] pl-10 pr-4 text-sm transition-colors placeholder:text-neutral-600 hover:border-[#333] focus-visible:border-neutral-500 focus-visible:outline-none"
				/>
			</div>
			{tags.length > 0 && (
				<div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
					{chip(ALL_TAGS_VALUE, allTagsText)}
					{tags.map((tag) => chip(tag.slug, tag.name))}
				</div>
			)}
		</div>
	);
}
