"use client";

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "@/components/ui/link";
import { cn } from "@/lib/utils";
import { type ReactNode, useState } from "react";
import { Columns } from "./Columns";
import { Frame } from "./Frame";
import { Eyebrow, H2 } from "./Section";

export type Faq = { question: string; answer: ReactNode | ReactNode[] };
export type FaqGroup = { title: string; text: string; items: readonly Faq[] };

const linkClass =
	"text-foreground underline underline-offset-4 transition-colors hover:text-foreground/80";

export function FaqSection({
	id,
	label,
	title,
	description,
	items = [],
	groups,
	defaultOpen,
	hideContactLink,
}: {
	id?: string;
	label?: string;
	title: string;
	description?: ReactNode;
	items?: readonly Faq[];
	groups?: readonly FaqGroup[];
	defaultOpen?: string;
	hideContactLink?: boolean;
}) {
	const [active, setActive] = useState(0);
	const shown = groups ? groups[active].items : items;

	return (
		<section id={id} className="scroll-mt-14 border-t border-border">
			<Frame marks>
				<Columns
					asideClassName={groups && "lg:min-h-[571px]"}
					aside={
						<>
							{label && <Eyebrow>{label}</Eyebrow>}
							<h2 className={cn(H2, "max-w-md")}>{title}</h2>
							{description && (
								<p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
									{description}
								</p>
							)}
							{groups && (
								<div
									role="group"
									aria-label="Question topics"
									className="mt-2 flex w-full max-w-md overflow-hidden rounded-xl border border-border bg-card max-lg:divide-x max-lg:divide-border lg:mt-auto lg:max-w-none lg:flex-col lg:divide-y lg:divide-border"
								>
									{groups.map((group, i) => (
										<button
											key={group.title}
											type="button"
											aria-pressed={i === active}
											onClick={() => setActive(i)}
											className={cn(
												"flex items-center justify-center gap-4 max-lg:flex-1 px-2 py-3 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring lg:justify-between lg:px-5 lg:py-4 lg:text-left",
												i === active && "bg-accent",
											)}
										>
											<span>
												<span
													className={cn(
														"block text-sm font-medium transition-colors lg:text-[15px]",
														i === active
															? "text-foreground"
															: "text-muted-foreground",
													)}
												>
													{group.title}
												</span>
												<span className="mt-0.5 block text-sm text-muted-foreground max-lg:hidden">
													{group.text}
												</span>
											</span>
											<span className="text-sm tabular-nums text-muted-foreground max-lg:hidden">
												{group.items.length}
											</span>
										</button>
									))}
								</div>
							)}
						</>
					}
				>
					<Accordion
						key={active}
						type="single"
						collapsible
						defaultValue={defaultOpen}
						className="surface w-full overflow-hidden rounded-xl"
					>
						{shown.map((faq) => (
							<AccordionItem
								value={faq.question}
								key={faq.question}
								className="last:border-b-0"
							>
								<AccordionTrigger className="px-4 text-left text-sm outline-none hover:bg-muted focus-visible:bg-muted sm:px-5">
									{faq.question}
								</AccordionTrigger>
								<AccordionContent className="space-y-3 px-4 pr-10 sm:px-5 sm:pr-12">
									{Array.isArray(faq.answer)
										? faq.answer.map((paragraph, i) => (
												<p key={i}>{paragraph}</p>
											))
										: faq.answer}
								</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
					<p className="mt-6 text-sm leading-relaxed text-muted-foreground max-lg:text-balance max-lg:text-center">
						Can't find what you're looking for?{" "}
						<span className="max-sm:block">
							Ask on{" "}
							<Link
								href="https://discord.gg/2tBnJ3jDJc"
								target="_blank"
								rel="noopener noreferrer"
								className={linkClass}
							>
								Discord
							</Link>
							{!hideContactLink && (
								<>
									{" "}
									or{" "}
									<Link href="/contact" className={linkClass}>
										contact us
									</Link>
								</>
							)}
							.
						</span>
					</p>
				</Columns>
			</Frame>
		</section>
	);
}
