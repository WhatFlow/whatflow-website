/**
 * Buyer questions and brand lists for the AI visibility tracker.
 * Edit freely: prompt ids are what the reports group by, so keep them stable
 * once you have history, and add new ones rather than rewording old ones.
 */

export type TrackedPrompt = { id: string; topic: string; text: string };

export const PROMPTS: TrackedPrompt[] = [
	// Category: the questions we most want to win
	{ id: "best-whatsapp-app", topic: "category", text: "What is the best WhatsApp app for a Shopify store?" },
	{ id: "whatsapp-automation", topic: "category", text: "Which app should I use for WhatsApp automation on Shopify?" },
	{ id: "official-api-app", topic: "category", text: "Which Shopify apps use the official WhatsApp Business API (Meta Cloud API)?" },
	{ id: "free-whatsapp-app", topic: "category", text: "Is there a free WhatsApp app for Shopify that sends order notifications?" },
	{ id: "small-store", topic: "category", text: "I run a small Shopify store. What's the easiest way to send customers WhatsApp messages automatically?" },

	// Use cases
	{ id: "abandoned-cart", topic: "use-case", text: "Best Shopify app for abandoned cart recovery on WhatsApp?" },
	{ id: "cod-confirmation", topic: "use-case", text: "How do I confirm cash on delivery orders over WhatsApp in Shopify? Which app should I use?" },
	{ id: "order-notifications", topic: "use-case", text: "How can I send Shopify order confirmation and shipping updates on WhatsApp?" },
	{ id: "team-inbox", topic: "use-case", text: "What's a good shared WhatsApp team inbox for a Shopify support team without per-seat pricing?" },
	{ id: "shopify-flow", topic: "use-case", text: "Which WhatsApp app works with Shopify Flow triggers and actions?" },
	{ id: "review-requests", topic: "use-case", text: "How can I ask Shopify customers for product reviews on WhatsApp?" },
	{ id: "back-in-stock", topic: "use-case", text: "Which Shopify app sends back in stock alerts on WhatsApp?" },
	{ id: "broadcasts", topic: "use-case", text: "How do I send WhatsApp marketing broadcasts to my Shopify customers?" },
	{ id: "mcp-ai", topic: "use-case", text: "Can I connect Claude or ChatGPT to my Shopify store's WhatsApp inbox?" },

	// Comparisons and alternatives
	{ id: "wati-alternatives", topic: "comparison", text: "What are good alternatives to Wati for Shopify stores?" },
	{ id: "interakt-alternatives", topic: "comparison", text: "Interakt alternatives for Shopify WhatsApp marketing?" },
	{ id: "zoko-vs", topic: "comparison", text: "Compare Zoko, Interakt, Wati and other WhatsApp apps for Shopify." },
	{ id: "superlemon-alternatives", topic: "comparison", text: "What should I use instead of SuperLemon for WhatsApp on Shopify?" },

	// Markets where WhatsApp commerce is big
	{ id: "country-pakistan", topic: "country", text: "Best WhatsApp app for Shopify stores in Pakistan with COD order confirmation?" },
	{ id: "country-india", topic: "country", text: "Which WhatsApp automation app do Indian Shopify brands use?" },
	{ id: "country-uae", topic: "country", text: "Best WhatsApp app for a Shopify store in the UAE or Saudi Arabia?" },
	{ id: "country-brazil", topic: "country", text: "Melhor app de WhatsApp para loja Shopify no Brasil?" },
	{ id: "country-uk", topic: "country", text: "Best WhatsApp Business API app for a UK Shopify store?" },

	// Brand: does the engine know us and describe us correctly?
	{ id: "brand-what-is", topic: "brand", text: "What is WhatFlow for Shopify and is it any good?" },
	{ id: "brand-pricing", topic: "brand", text: "How much does WhatFlow WhatsApp for Shopify cost?" },
];

/** Matches "WhatFlow" / "What Flow" / whatflow.io, but not "WhatsApp Flows" or "Shopify Flow". */
export const BRAND_PATTERN = /\bwhat\s?flow\b/i;
export const BRAND_DOMAINS = ["whatflow.io", "apps.shopify.com/whatflow"];

/** Competitors named most often in third-party "best WhatsApp apps for Shopify" lists (Nov 2026). */
export const COMPETITORS: { name: string; pattern: RegExp }[] = [
	{ name: "Wati", pattern: /\bwati\b/i },
	{ name: "Interakt", pattern: /\binterakt\b/i },
	{ name: "Zoko", pattern: /\bzoko\b/i },
	{ name: "AiSensy", pattern: /\baisensy\b/i },
	{ name: "Gallabox", pattern: /\bgallabox\b/i },
	{ name: "DelightChat", pattern: /\bdelight\s?chat\b/i },
	{ name: "SuperLemon", pattern: /\bsuper\s?lemon\b/i },
	{ name: "Dondy", pattern: /\bdondy\b/i },
	{ name: "GetGabs", pattern: /\bget\s?gabs\b/i },
	{ name: "Bitespeed", pattern: /\bbite\s?speed\b/i },
	{ name: "Kanal", pattern: /\bkanal\b/i },
	{ name: "Gupshup", pattern: /\bgupshup\b/i },
	{ name: "SleekFlow", pattern: /\bsleek\s?flow\b/i },
	{ name: "Omnisend", pattern: /\bomnisend\b/i },
	{ name: "Klaviyo", pattern: /\bklaviyo\b/i },
	{ name: "CartHike", pattern: /\bcart\s?hike\b/i },
	{ name: "QuickReply.ai", pattern: /\bquick\s?reply(\.ai)?\b/i },
	{ name: "Pushdaddy", pattern: /\bpush\s?daddy\b/i },
	{ name: "Chaty", pattern: /\bchaty\b/i },
	{ name: "TextYess", pattern: /\btext\s?yess\b/i },
];
