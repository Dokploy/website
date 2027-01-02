"use client";

import { INSET } from "@/components/page/Frame";
import { useDebounce } from "@/lib/hooks/use-debounce";
import { cn } from "@/lib/utils";
import { useRouter } from "@tanstack/react-router";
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
				className={cn(
					"h-9 flex-none rounded-lg border px-3 text-[13px] font-medium outline-none transition-colors focus-visible:border-ring",
					on
						? "border-input bg-accent text-foreground"
						: "border-border text-muted-foreground hover:border-input hover:text-foreground",
				)}
			>
				{label}
			</button>
		);
	};

	return (
		<div
			className={cn(
				"flex flex-col gap-3 border-t border-border py-4 transition-opacity lg:flex-row",
				INSET,
				isPending && "opacity-70",
			)}
		>
			<div className="relative flex-none lg:w-80">
				<div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
					<Search className="size-4 text-muted-foreground" />
				</div>
				<input
					type="text"
					defaultValue={initialSearch}
					onChange={handleSearch}
					placeholder={searchPlaceholder}
					aria-label={searchPlaceholder}
					className="h-9 w-full rounded-lg border border-input bg-field pl-10 pr-4 text-sm transition-colors placeholder:text-muted-foreground/70 hover:border-ring focus-visible:border-ring focus-visible:outline-none"
				/>
			</div>
			{tags.length > 0 && (
				<div className="flex min-w-0 gap-2 overflow-x-auto [scrollbar-width:none] max-lg:-mx-5 max-lg:px-5">
					{chip(ALL_TAGS_VALUE, allTagsText)}
					{tags.map((tag) => chip(tag.slug, tag.name))}
				</div>
			)}
		</div>
	);
}
