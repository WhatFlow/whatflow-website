"use client";

import { Sticker } from "./site/Sticker";
import { APP_RATINGS } from "@/lib/app-ratings";
import "./reviews.css";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

type ReviewItem = {
	id: string | number;
	author: string;
	rating: number;
	body: string;
	faviconUrl?: string;
	favicon?: { url?: string };
};

const batchSize = 6;

function ReviewCard({ review }: { review: ReviewItem }) {
	const [failed, setFailed] = useState(false);
	const avatarUrl = review.favicon?.url || review.faviconUrl;
	const initials = review.author
		.split(" ")
		.map((n) => n[0])
		.join("")
		.substring(0, 2)
		.toUpperCase();

	return (
		<figure className="merchant-quote" data-reveal>
			<figcaption>
				{avatarUrl && !failed ? (
					<Image src={avatarUrl} width={38} height={38} alt="" onError={() => setFailed(true)} />
				) : (
					<span aria-hidden="true">{initials}</span>
				)}
				<cite dir="auto">{review.author}</cite>
				<svg viewBox="0 0 100 20" role="img" aria-label="5 out of 5 stars">
					{[0, 20, 40, 60, 80].map((x) => (
						<path
							key={x}
							transform={`translate(${x} 0)`}
							d="M10 1.3l2.7 5.4 6 .9-4.4 4.2 1 6L10 15l-5.3 2.8 1-6L1.3 7.6l6-.9Z"
						/>
					))}
				</svg>
			</figcaption>
			<blockquote dir="auto">{review.body}</blockquote>
		</figure>
	);
}

export function ReviewsSection({ darkMode = false }: { darkMode?: boolean } = {}) {
	const [reviews, setReviews] = useState<ReviewItem[]>([]);
	const [limit, setLimit] = useState(batchSize);

	const marker = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const target = marker.current;
		if (!target) return;
		const controller = new AbortController();
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			fetch("/api/reviews?limit=50&where[active][equals]=true", { signal: controller.signal })
				.then((res) => res.json() as Promise<{ docs?: ReviewItem[] }>)
				.then((data) => {
					if (data && Array.isArray(data.docs) && data.docs.length > 0) {
						const fiveStar = data.docs.filter((r: ReviewItem) => r.rating === 5 && r.body?.trim() && r.author?.trim());
						if (fiveStar.length > 0) {
							setReviews(fiveStar);
						}
					}
				})
				.catch(() => {
					// Leave testimonials empty when no published reviews are available.
				});
		}, { rootMargin: "1400px 0px" });
		observer.observe(target);
		return () => {
			observer.disconnect();
			controller.abort();
		};
	}, []);

	if (reviews.length === 0) return <div ref={marker} aria-hidden="true" />;

	const visible = reviews.slice(0, limit);
	return (
		<section
			className="wf-section merchant-reviews"
			data-tone={darkMode ? "dark" : "paper"}
			aria-label="Merchant reviews"
		>
			<div className="wf-shell">
				<div className="merchant-heading">
					<h2 className="wf-h2">
						Merchant reviews <Sticker name="review" />
					</h2>
					<a href={APP_RATINGS.api.url + "#reviews"}>
						Read on Shopify <span aria-hidden="true">↗</span>
					</a>
				</div>
				{Array.from({ length: Math.ceil(visible.length / batchSize) }, (_, i) => (
					<div className="merchant-batch" key={i}>
						{visible.slice(i * batchSize, (i + 1) * batchSize).map((r) => (
							<ReviewCard key={r.id} review={r} />
						))}
					</div>
				))}
				<div className="merchant-more">
					<span className="sr-only" role="status">
						{visible.length} of {reviews.length} reviews shown
					</span>
					{limit < reviews.length && (
						<button type="button" className="wf-btn" onClick={() => setLimit((n) => n + batchSize)}>
							Show more reviews <span aria-hidden="true">+</span>
						</button>
					)}
				</div>
			</div>
		</section>
	);
}
