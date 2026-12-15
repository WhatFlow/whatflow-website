"use client";

import { Sticker } from "../site/Sticker";
import { MessageTime } from "../site/MessageTime";
import Image from "next/image";
import Link from "next/link";
import { stories } from "./hero-stories";
import { useEffect, useRef, useState } from "react";
import { getShopifyAppUrl } from "@/lib/shopify-app";
import { APP_RATINGS } from "@/lib/app-ratings";

const STORY_DURATION = 8000;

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
		for (const asset of [stories[next].photo, stories[next].image]) {
			const image = new window.Image();
			image.src = `/brand/stories/${asset}.webp`;
		}
		const timer = window.setTimeout(() => setIndex(next), STORY_DURATION);
		return () => window.clearTimeout(timer);
	}, [index, running]);

	return (
		<>
			<section ref={hero} className="story-hero" aria-labelledby="story-headline" aria-roledescription="carousel">
				<div className="story-photo" data-photo={story.photo} key={story.photo}>
					<Image src={`/brand/stories/${story.photo}.webp`} alt="" fill unoptimized priority />
				</div>
				<div className="story-frame">
					<div className="story-intro">
						<h1 id="story-headline">
							Turn WhatsApp
							<br />
							chats into <em>sales.</em>
						</h1>
						<div className="story-description">
							{stories.map((item, i) => (
								<p key={item.label} aria-hidden={i !== index}>
									{item.description}
								</p>
							))}
						</div>
						<div className="story-actions">
							<a
								href={getShopifyAppUrl("hero_cta")}
								target="_blank"
								rel="noopener noreferrer"
								className="story-install"
							>
								<Image src="/shopify-brand-assets/02-glyph/svg/glyph-black.svg" width={21} height={23} alt="" /> Install
								on Shopify
							</a>
							<a href="#see-it-work">
								See how it works <Arrow />
							</a>
						</div>
					</div>
					<div className="story-chat" aria-live={running ? "off" : "polite"} aria-atomic="true">
						<div key={story.label} className="story-sequence">
							<Sticker name={story.sticker} />
							<span className="story-stamp">
								<Image src="/shopify-brand-assets/02-glyph/svg/glyph-black.svg" width={16} height={18} alt="" />
								{story.result}
							</span>
							<div className="story-sent">
								<div className="story-item">
									<Image src={`/brand/stories/${story.image}.webp`} width={50} height={50} alt="" unoptimized />
									<div>
										<strong>{story.product}</strong>
										<span>{story.detail}</span>
									</div>
								</div>
								{story.message}
								<MessageTime time="10:24" />
							</div>
							<div className="story-reply">
								{story.reply}
								<span className="story-reaction" aria-hidden="true">
									{story.reaction}
								</span>
								<MessageTime time="10:25" read />
							</div>
						</div>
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
							<span>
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
