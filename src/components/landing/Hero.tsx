"use client";

import "./collage.css";
import { OrderChoices, type OrderChoice } from "../site/OrderChoices";
import { Sticker } from "../site/Sticker";
import { MessageTime } from "../site/MessageTime";
import Image from "next/image";
import Link from "next/link";
import { stories } from "./hero-stories";
import { useEffect, useRef, useState } from "react";
import { getShopifyAppUrl } from "@/lib/shopify-app";
import { APP_RATINGS } from "@/lib/app-ratings";

const STORY_DURATION = 8000;
const smallFrame = "(max-width: 540px)";
const portrait = (name: string, compact = false) => `/brand/optimized/${name}-${compact ? 540 : 960}.webp`;
const thumbnail = (name: string) => `/brand/optimized/${name}-thumb.webp`;

export function Arrow({ back = false }: { back?: boolean }) {
	return (
		<svg
			aria-hidden="true"
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.7"
			strokeLinecap="round"
			strokeLinejoin="round"
			style={{ transform: back ? "rotate(180deg)" : undefined }}
		>
			<path d="M4 12h16m-7-7 7 7-7 7" />
		</svg>
	);
}

function CollageChat({ story, onSelect }: { story: (typeof stories)[number]; onSelect: () => void }) {
	const [answer, choose] = useState<OrderChoice>("Confirm");
	const confirmation = "orderConfirmation" in story;
	const cancelled = answer === "Cancel";
	return (
		<div className="story-sequence">
<span className="sr-only">{story.description}</span>
			<Sticker name={story.sticker} />
			<div className="story-sent">
				<div className="story-item">
					<Image src={thumbnail(story.image)} width={58} height={58} alt="" unoptimized />
					<div>
						<strong>{story.product}</strong>
						<span>{story.detail}</span>
					</div>
				</div>
				<div className="collage-text">
					{story.message}
					<MessageTime time="10:24" />
				</div>
				{confirmation && (
					<OrderChoices
						selected={answer}
						onChoose={(value) => {
							choose(value);
							onSelect();
						}}
					/>
				)}
			</div>
			<div key={answer} className="story-reply">
				{confirmation ? answer : story.reply}
				<MessageTime time="10:25" read />
				<span className="story-reaction" aria-hidden="true">
					{cancelled ? "👌" : story.reaction}
				</span>
			</div>
			<span className="story-stamp">{cancelled ? "Cancellation requested" : "✓ " + story.result}</span>
		</div>
	);
}

export function Hero() {
	const [index, setIndex] = useState(0);
	const story = stories[index];
	const hero = useRef<HTMLElement>(null);
	const [paused, setPaused] = useState(false);
	const [visible, setVisible] = useState(false);
	const [reading, setReading] = useState(false);
	const running = visible && !paused && !reading;

	useEffect(() => {
		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
		const respectMotion = () => {
			if (motion.matches) setPaused(true);
		};
		respectMotion();
		motion.addEventListener("change", respectMotion);
		let inView = false;
		const sync = () => setVisible(inView && !document.hidden);
		const observer = new IntersectionObserver(([entry]) => {
			inView = entry.isIntersecting;
			sync();
		});
		if (hero.current) observer.observe(hero.current);
		document.addEventListener("visibilitychange", sync);
		return () => {
			observer.disconnect();
			document.removeEventListener("visibilitychange", sync);
			motion.removeEventListener("change", respectMotion);
		};
	}, []);

	useEffect(() => {
		if (!running) return;
		const next = (index + 1) % stories.length;
		// Let the current slide finish first. Don't fetch future slides when paused or offscreen.
		const warmup = window.setTimeout(() => {
			const compact = window.matchMedia(smallFrame).matches;
			const { photo, companion, image } = stories[next];
			for (const src of [portrait(photo, compact), portrait(companion, compact), thumbnail(image)]) {
				const preload = new window.Image();
				preload.fetchPriority = "low";
				preload.src = src;
			}
		}, STORY_DURATION - 3000);
		const timer = window.setTimeout(() => setIndex(next), STORY_DURATION);
		return () => {
			window.clearTimeout(warmup);
			window.clearTimeout(timer);
		};
	}, [index, running]);

	return (
		<>
			<section ref={hero} className="story-hero" aria-labelledby="story-headline" aria-roledescription="carousel">
				<div className="collage-copy">
					<h1 id="story-headline">
						Your Shopify
						<br />
						store, one
						<br />
						<em>chat away.</em>
					</h1>
					<p className="collage-wide">
						Answer questions, send product links and follow up on orders in WhatsApp. Your whole team shares one inbox.
					</p>
					<p className="collage-small">Recover carts, confirm orders and support shoppers in one WhatsApp inbox.</p>
					<div className="story-actions">
						<a href={getShopifyAppUrl("hero_cta")} target="_blank" rel="noopener noreferrer" className="story-install">
							<Image src="/shopify-brand-assets/02-glyph/svg/glyph-black.svg" width={21} height={23} alt="" /> Install
							on Shopify
						</a>
						<a href="#see-it-work">
							See how it works <Arrow />
						</a>
					</div>
				</div>
				<div className="collage-photos">
					{[story.photo, story.companion].map((photo) => (
						<div className="collage-photo" key={photo} data-photo={photo}>
							<picture>
								<source media={smallFrame} srcSet={portrait(photo, true)} />
								<Image src={portrait(photo)} alt="" fill unoptimized loading="eager" fetchPriority="high" />
							</picture>
						</div>
					))}
				</div>
				<div
					className="story-chat"
					aria-live={running ? "off" : "polite"}
					aria-atomic="true"
					onFocus={() => setPaused(true)}
				>
					<CollageChat key={story.label} story={story} onSelect={() => setPaused(true)} />
				</div>
				<div className="story-controls">
					<button
						aria-label={paused ? "Play slideshow" : "Pause slideshow"}
						onClick={() => setPaused((value) => !value)}
					>
						<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
							<path d={paused ? "M4 2L16 9L4 16Z" : "M4 3h3.5v12H4zM10.5 3H14v12h-3.5z"} />
						</svg>
					</button>
					{[-1, 1].map((step) => (
						<button
							key={step}
							aria-label={step < 0 ? "Previous conversation" : "Next conversation"}
							onClick={() => setIndex((index + step + stories.length) % stories.length)}
						>
							<Arrow back={step < 0} />
						</button>
					))}
					<div>
						<span className="sr-only">
							{String(index + 1).padStart(2, "0")} / {stories.length}
						</span>
						<Link
							href={`/docs/${story.guide}`}
							prefetch={false}
							onMouseEnter={() => setReading(true)}
							onMouseLeave={() => setReading(false)}
							onFocus={() => setPaused(true)}
						>
							{story.label} <Arrow />
						</Link>
					</div>
				</div>
			</section>
			<div className="story-trust">
				<a href={APP_RATINGS.api.url + "#reviews"}>
					<span aria-hidden="true">★★★★★</span> {APP_RATINGS.api.rating.toFixed(1)} on Shopify
				</a>
				<div>
					<Image width={22} height={24} src="/shopify-brand-assets/02-glyph/svg/glyph-color.svg" alt="" /> Built for
					Shopify
				</div>
				<div>
					<Image width={69} height={20} unoptimized src="/brand/meta-lockup.webp" alt="Meta" /> Tech Partner
				</div>
				<div>
					<Image
						width={24}
						height={24}
						src="/meta-brand-assets/whatsapp-brand-assets/01_Glyph/01_Digital RGB/03_SVG/Digital_Glyph_Green_RGB_2026.svg"
						alt=""
					/>{" "}
					Official WhatsApp API
				</div>
			</div>
		</>
	);
}
