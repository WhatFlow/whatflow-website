import type { portraits } from "./portraits";
import { Sticker } from "../site/Sticker";
import Image from "next/image";
import type { ReactNode } from "react";
import { ChatExchange } from "./ChatExchange";

type Story = {
	photo: (typeof portraits)[number];
	sticker: import("./Sticker").StickerName;
	message?: string;
	orderConfirmation?: boolean;
	reply?: string;
};

/** Preserve the full accessible title, keeping terminal punctuation on the same line. */
export function Headline({ title, accent }: { title: string; accent?: string[] }) {
	const phrase = accent?.join(" ");
	if (!phrase) return title;
	const at = title.toLowerCase().indexOf(phrase.toLowerCase());
	if (at < 0) return title;
	const end = at + phrase.length;
	const stop = /[.!?]/.test(title.charAt(end)) ? end + 1 : end;
	return (
		<>
			{title.slice(0, at)}
			<span className="wf-mark">{title.slice(at, stop)}</span>
			{title.slice(stop)}
		</>
	);
}

export function StoryPortrait({ story }: { story: Story }) {
	return (
		<div className="wf-portrait">
			<Sticker name={story.sticker} />
			<picture>
				<source media="(max-width: 540px)" srcSet={`/brand/optimized/${story.photo}-mobile.webp`} />
				<Image loading="eager" fetchPriority="high" unoptimized fill alt="" src={`/brand/stories/${story.photo}.webp`} />
			</picture>
			{story.message && story.reply && (
				<ChatExchange orderConfirmation={story.orderConfirmation} message={story.message} reply={story.reply} />
			)}
		</div>
	);
}

export function PageHero({
	title,
	accent,
	story,
	sub,
	actions,
	children,
	tone = "paper",
	id,
	meta,
}: {
	/** Ignored: the headline announces the page. Kept so existing callers compile. */
	kicker?: ReactNode;
	story?: Story;
	title: string;
	accent?: string[];
	sub?: ReactNode;
	actions?: ReactNode;
	/** Optional visual; switches the hero to a two-column layout. */
	children?: ReactNode;
	tone?: "paper" | "dark" | "mint";
	id?: string;
	/** Small row under the actions (trust badges, dates, tags). */
	meta?: ReactNode;
}) {
	return (
		<section id={id} className="wf-hero" data-tone={tone} data-split={Boolean(children || story)}>
			<div className="wf-shell wf-hero-grid">
				<div className="wf-hero-copy">
					<h1 className="wf-hero-title">
						<Headline title={title} accent={accent} />
					</h1>
					{sub && <div className="wf-hero-sub wf-load">{sub}</div>}
					{actions && <div className="wf-hero-actions wf-load">{actions}</div>}
					{meta && <div className="wf-hero-meta wf-load">{meta}</div>}
				</div>
				{story && <StoryPortrait story={story} />}
				{children && <div className="wf-hero-visual wf-load">{children}</div>}
			</div>
		</section>
	);
}

export function SectionHead({
	kicker,
	title,
	sub,
	center = false,
	light = false,
	id,
	as: Tag = "h2",
}: {
	/** Shown as a bold lead-in at the start of `sub`; dropped when there is no sub. */
	kicker?: ReactNode;
	title: ReactNode;
	sub?: ReactNode;
	center?: boolean;
	light?: boolean;
	id?: string;
	as?: "h2" | "h3";
}) {
	return (
		<div className="wf-head" data-center={center} data-light={light} data-reveal>
			<Tag id={id} className="wf-h2">
				{title}
			</Tag>
			{sub && (
				<p className="wf-lead">
					{kicker && <b className="wf-leadin">{kicker}.</b>} {sub}
				</p>
			)}
		</div>
	);
}

export function Hl({ children }: { children: ReactNode }) {
	return <em className="wf-emphasis">{children}</em>;
}

/** Page section with consistent spacing and background tone. */
export function Section({
	children,
	tone = "paper",
	id,
	className = "",
	label,
}: {
	children: ReactNode;
	tone?: "paper" | "white" | "mint" | "dark" | "green";
	id?: string;
	className?: string;
	label?: string;
}) {
	return (
		<section id={id} className={`wf-section ${className}`} data-tone={tone} aria-labelledby={label}>
			<div className="wf-shell">{children}</div>
		</section>
	);
}
