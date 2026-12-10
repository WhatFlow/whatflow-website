/** Shopify App Store ratings, copied from the live listings. Update all figures together. */
export const RATINGS_CHECKED_AT = "2026-12-11";
export const APP_RATINGS = {
	api: { name: "WhatFlow WhatsApp Business API", url: "https://apps.shopify.com/whatflow-official-api", rating: 5.0, count: 113, fiveStar: 112, connection: "Official Meta WhatsApp Cloud API" },
	chat: { name: "WhatFlow Chat Automation", url: "https://apps.shopify.com/whatflow", rating: 4.1, count: 382, fiveStar: 269, connection: "Linked device" },
};
/** Shape served by the /ai JSON routes. */
export const SHOPIFY_APP_STORE_RATINGS = {
	checked_at: RATINGS_CHECKED_AT,
	note: "Each rating belongs to its own Shopify App Store listing; they are not combined.",
	apps: Object.values(APP_RATINGS).map(({ name, url, rating, count, fiveStar, connection }) => ({ name, url, rating, scale: 5, rating_count: count, five_star_count: fiveStar, connection })),
};
