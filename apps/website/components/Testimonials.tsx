"use client";
import {
	LandingHeading,
	LandingSection,
	SectionBg,
} from "./landing/primitives";

const reviews = [
	{
		name: "Duras",
		username: "@duras",
		body: "This app convinced me to try something beyond pure Docker Compose. It’s a pleasure to contribute to such an awesome project!",
		img: "https://avatar.vercel.sh/duras",
	},
	{
		name: "apis",
		username: "@apis",
		body: "I replaced my previous setup with Dokploy today. It’s stable, easy to use, and offers excellent support!",
		img: "https://avatar.vercel.sh/apis",
	},
	{
		name: "yayza_",
		username: "@yayza_",
		body: "Migrated all my services to Dokploy—it worked seamlessly! The level of configuration is perfect for all kinds of projects.",
		img: "https://avatar.vercel.sh/yayza",
	},
	{
		name: "Vaurion",
		username: "@vaurion",
		body: "Dokploy makes my deployments incredibly easy. I just test locally, push a preview to GitHub, and Dokploy takes care of the rest.",
		img: "https://avatar.vercel.sh/vaurion",
	},
	{
		name: "vinum?",
		username: "@vinum",
		body: "Dokploy is everything I wanted in a PaaS. The functionality is impressive, and it's completely free!",
		img: "https://avatar.vercel.sh/vinum",
	},
	{
		name: "vadzim",
		username: "@vadzim",
		body: "Dokploy is fantastic! I rarely encounter any deployment issues, and the community support is top-notch.",
		img: "https://avatar.vercel.sh/vadzim",
	},
	{
		name: "Slurpy Beckerman",
		username: "@slurpy",
		body: "This is exactly what I want in a deployment system. I’ve restructured my dev process around Dokploy!",
		img: "https://avatar.vercel.sh/slurpy",
	},
	{
		name: "lua",
		username: "@lua",
		body: "Dokploy is genuinely so nice to use. The hard work behind it really shows.",
		img: "https://avatar.vercel.sh/lua",
	},
	{
		name: "johnnygri",
		username: "@johnnygri",
		body: "Dokploy is a complete joy to use. I’m running a mix of critical and low-priority services seamlessly across servers.",
		img: "https://avatar.vercel.sh/johnnygri",
	},
	{
		name: "HiJoe",
		username: "@hijoe",
		body: "Setting up Dokploy was great—simple, intuitive, and reliable. Perfect for small to medium-sized businesses.",
		img: "https://avatar.vercel.sh/hijoe",
	},
	{
		name: "johannes0910",
		username: "@johannes0910",
		body: "Dokploy has been a game-changer for my side projects. Solid UI, straightforward Docker abstraction, and great design.",
		img: "https://avatar.vercel.sh/johannes0910",
	},
];

const ReviewCard = ({
	img,
	name,
	username,
	body,
}: {
	img: string;
	name: string;
	username: string;
	body: string;
}) => {
	return (
		<figure className="lp-lift mb-3 flex break-inside-avoid flex-col gap-5 border border-border bg-[#0a0a0a] p-6">
			<blockquote className="text-[15px] leading-relaxed text-neutral-200">
				{body}
			</blockquote>
			<div className="flex items-center gap-3">
				<img
					className="size-8 rounded-full border border-border"
					width="32"
					height="32"
					alt=""
					src={img}
				/>
				<div className="flex flex-col">
					<figcaption className="text-[13px] font-semibold text-foreground">
						{username}
					</figcaption>
					<p className="text-xs text-muted-foreground">{name}</p>
				</div>
			</div>
		</figure>
	);
};

export function Testimonials({ index }: { index?: string }) {
	return (
		<LandingSection
			id="testimonials"
			ariaLabel="What our customers are saying"
			bg={<SectionBg pattern="dots" />}
		>
			<LandingHeading
				center
				index={index}
				label="Testimonials"
				accent="#f472b6"
				title="Why Developers Love Dokploy"
				description="Think we’re bragging? Hear from the devs who once doubted too—until Dokploy made their lives (and deployments) surprisingly easier."
			/>
			<div className="mt-14 columns-1 gap-3 sm:columns-2 lg:columns-3">
				{reviews.map((review) => (
					<ReviewCard key={review.username} {...review} />
				))}
			</div>
		</LandingSection>
	);
}
