import { APP_RATINGS, RATINGS_CHECKED_AT } from "@/lib/app-ratings";

const checked = new Date(RATINGS_CHECKED_AT).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** What merchants say on the Shopify App Store. Each rating stays with its own listing. */
export function RatingProof() {
	const { api, chat } = APP_RATINGS;
	return (
		<aside className="wf-card" style={{ background: "var(--mint)" }} aria-label="WhatFlow ratings on the Shopify App Store">
			<h2 className="font-display text-2xl font-bold tracking-tight" style={{ margin: 0 }}>{api.rating.toFixed(1)}★ from {api.count} ratings: among the top-rated apps on the Shopify App Store</h2>
			<p className="mt-3">{api.fiveStar} of the {api.count} ratings on <a href={`${api.url}/reviews`} className="underline font-bold" rel="noopener noreferrer">{api.name}</a> are five stars, and 5.0 is the highest rating an app can show. More than a third of its reviews praise the support team.</p>
			<p className="mt-3">Our separate linked-device app, <a href={`${chat.url}/reviews`} className="underline font-bold" rel="noopener noreferrer">{chat.name}</a>, is rated {chat.rating} from {chat.count} ratings, {chat.fiveStar} of them five-star.</p>
			<p className="mt-3 text-sm text-[var(--text-muted)]">Checked {checked}.</p>
		</aside>
	);
}
