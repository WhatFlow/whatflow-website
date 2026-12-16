"use client";

import { lazy, Suspense, useState, useEffect, useRef } from "react";
import type { ReviewItem } from "./ReviewList";

const loadReviews = () => import("./ReviewList");
const ReviewList = lazy(loadReviews);

export function ReviewsSection({ darkMode = false }: { darkMode?: boolean } = {}) {
	const [reviews, setReviews] = useState<ReviewItem[]>([]);

	const marker = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const target = marker.current;
		if (!target) return;
		const controller = new AbortController();
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			void loadReviews().catch(() => {});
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

	return <Suspense fallback={null}><ReviewList reviews={reviews} darkMode={darkMode} /></Suspense>;
}
