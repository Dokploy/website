import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "@/components/ui/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Columns } from "./Columns";
import { Frame } from "./Frame";
import { Eyebrow, H2 } from "./Section";

export type Faq = { question: string; answer: ReactNode | ReactNode[] };

const linkClass =
	"text-foreground underline underline-offset-4 transition-colors hover:text-foreground/80";

export function FaqSection({
	id,
	label,
	title,
	description,
	items,
	defaultOpen,
	centerOnMobile,
}: {
	id?: string;
	label?: string;
	title: string;
	description?: ReactNode;
	items: readonly Faq[];
	defaultOpen?: string;
	centerOnMobile?: boolean;
}) {
	return (
		<section id={id} className="scroll-mt-14 border-t border-border">
			<Frame marks>
				<Columns
					centerOnMobile={centerOnMobile}
					aside={
						<>
							{label && <Eyebrow>{label}</Eyebrow>}
							<h2 className={cn(H2, "max-w-md")}>{title}</h2>
							{description && (
								<p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
									{description}
								</p>
							)}
						</>
					}
				>
					<Accordion
						type="single"
						collapsible
						defaultValue={defaultOpen}
						className="surface w-full overflow-hidden rounded-xl"
					>
						{items.map((faq) => (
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
					<p className="mt-6 text-sm leading-relaxed text-muted-foreground">
						Can't find what you're looking for? Ask on{" "}
						<Link
							href="https://discord.gg/2tBnJ3jDJc"
							target="_blank"
							rel="noopener noreferrer"
							className={linkClass}
						>
							Discord
						</Link>{" "}
						or{" "}
						<Link href="/contact" className={linkClass}>
							contact us
						</Link>
						.
					</p>
				</Columns>
			</Frame>
		</section>
	);
}
