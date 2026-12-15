import { MarketingAnalytics } from "@/components/MarketingAnalytics";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, Space_Grotesk } from "next/font/google";
import "@/components/site/tokens.css";
import "../globals.css";
import "@/components/site/site.css";
import "@/components/site/editorial.css";
import "@/components/site/public-pages.css";
import { SiteMotion } from "@/components/site/SiteMotion";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { getOrganizationSchema, getWebSiteSchema } from "@/lib/schema-org";

const inter = Inter({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-space-grotesk",
});

// Heavy display face for the wordmark and marketing headlines.
const bricolage = Bricolage_Grotesque({
	subsets: ["latin"],
	weight: "800",
	display: "swap",
	variable: "--font-bricolage",
});

const siteUrl =
	process.env.NEXT_PUBLIC_SITE_URL ||
	(process.env.NODE_ENV === "production" ? "https://whatflow.io" : "http://localhost:3000");

const socialTitle = "WhatFlow | WhatsApp for Shopify";
const socialDescription = "Recover carts, confirm COD orders, and reply from one shared WhatsApp inbox.";
const socialImage = "/brand/whatflow-social-card-v3.png";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: "WhatFlow — WhatsApp Apps & Automations for Shopify Stores",
		template: "%s | WhatFlow",
	},
	description:
		"Automate WhatsApp marketing, follow up on abandoned carts, verify COD orders, and boost Shopify conversions with official Meta API.",
	keywords: [
		"Shopify WhatsApp app",
		"WhatsApp automation Shopify",
		"Abandoned cart recovery WhatsApp",
		"WhatFlow",
		"WhatsApp Business API Shopify",
		"enterprise WhatsApp inbox Shopify",
		"COD verification Shopify WhatsApp",
		"Shopify WhatsApp marketing",
	],
	alternates: {
		canonical: "/",
		types: {
			"application/rss+xml": `${siteUrl}/blog/rss.xml`,
		},
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: siteUrl,
		siteName: "WhatFlow",
		title: socialTitle,
		description: socialDescription,
		images: [
			{
				url: socialImage,
				width: 1200,
				height: 630,
				alt: "WhatFlow for Shopify with an example WhatsApp order conversation",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: socialTitle,
		description: socialDescription,
		creator: "@whatflow_io",
		images: [socialImage],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const orgSchema = getOrganizationSchema();
	const websiteSchema = getWebSiteSchema();

	return (
		<html lang="en" className={`scroll-smooth ${inter.variable} ${spaceGrotesk.variable} ${bricolage.variable}`}>
			<head>
				<link rel="icon" href="/brand/optimized/icon.png" type="image/png" />
				<link rel="alternate" type="application/json" title="WhatFlow service capabilities" href="/ai/service.json" />
				<link
					rel="alternate"
					type="application/rss+xml"
					title="WhatFlow Blog RSS Feed"
					href="/blog/rss.xml"
				/>
				<link
					rel="alternate"
					type="application/rss+xml"
					title="WhatFlow Changelog RSS Feed"
					href="/changelog/rss.xml"
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
				/>
			</head>
			<body
				className="antialiased bg-[var(--paper)] text-[var(--border-black)] selection:bg-[var(--green)] selection:text-black font-sans"
			>
				<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-white focus:text-black focus:p-4 focus:rounded-lg focus:ring-2 focus:ring-black">Skip to main content</a>
				<MarketingAnalytics />
				<SiteMotion />
				<Navbar />
				<main id="main-content" tabIndex={-1} className="min-h-screen">{children}</main>
				<Footer />
				<FloatingWhatsAppButton />
			</body>
		</html>
	);
}
