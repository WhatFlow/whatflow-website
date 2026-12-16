import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import createMDX from "@next/mdx";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

const nextConfig: NextConfig = {
	typescript: {
		ignoreBuildErrors: true,
	},
	images: {
		localPatterns: [
			{
				pathname: "/**",
			},
		],
		formats: ["image/avif", "image/webp"],
	},
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{
						key: "X-Content-Type-Options",
						value: "nosniff",
					},
					{
						key: "X-Frame-Options",
						value: "SAMEORIGIN",
					},
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
					{
						key: "Strict-Transport-Security",
						value: "max-age=63072000; includeSubDomains; preload",
					},
				],
			},
		];
	},
	// Editorial covers and screenshots moved to the Payload media library (R2) on 2026-11-05.
	// Keep old public/ URLs working for search engines, social shares and older revisions.
	async redirects() {
		const ext = ":file([a-z0-9-]+\\.(?:webp|jpg|jpeg|png|svg))";
		return [
			["/thumbnails/blog", "blog-cover-"],
			["/thumbnails/compare", "compare-cover-"],
			["/blog/shopify-flow", "blog-shopify-flow-"],
			["/blog/product-proof", "blog-product-proof-"],
			["/blog/enhancement", "blog-enhancement-"],
			["/blog/engineering", "blog-engineering-"],
			["/comparisons", "comparisons-"],
		].map(([from, prefix]) => ({ source: `${from}/${ext}`, destination: `/api/media/file/${prefix}:file`, permanent: true }))
			.concat([
				// Old URLs still shown in Google's AI features (Search Console, Nov 23, 2026).
				{ source: "/official-api-pricing", destination: "/pricing", permanent: true },
				{ source: "/privacy-policy", destination: "/privacy", permanent: true },
				{ source: "/resources", destination: "/blog", permanent: true },
				// Integration pages that described connections WhatFlow does not ship.
				...["klaviyo", "gorgias", "loox", "recharge"].map((slug) => ({ source: `/integrations/${slug}`, destination: "/integrations", permanent: true })),
			]);
	},
	// Packages with Cloudflare Workers specific implementations.
	serverExternalPackages: ["jose", "pg-cloudflare", "drizzle-kit"],
	webpack: (webpackConfig: any) => {
		webpackConfig.resolve.extensionAlias = {
			".cjs": [".cts", ".cjs"],
			".js": [".ts", ".tsx", ".js", ".jsx"],
			".mjs": [".mts", ".mjs"],
		};

		return webpackConfig;
	},
};

// Help-center articles live in src/content/docs/*.mdx and are compiled at build time.
const withMDX = createMDX({
	extension: /\.mdx$/,
	// The classic runtime makes MDX output call React.createElement from `react` itself.
	// Next does not alias `react/jsx-runtime` to its server build for .mdx files, so the
	// automatic runtime crashes in Server Components ("recentlyCreatedOwnerStacks").
	options: {
		jsxRuntime: "classic",
		pragma: "React.createElement",
		pragmaFrag: "React.Fragment",
		pragmaImportSource: "react",
		remarkPlugins: [remarkGfm],
		rehypePlugins: [rehypeSlug],
	},
});

const config = withPayload(withMDX(nextConfig), { devBundleServerPackages: false });
const payloadHeaders = config.headers!;
// Only the CMS renders a theme from client hints. Asking for a critical color
// hint on public routes restarts a first-time Chrome navigation.
config.headers = async () => (await payloadHeaders()).flatMap(rule => {
	if (rule.source !== "/:path*" || !rule.headers.some(h => h.key === "Critical-CH")) return [rule];
	const hint = (h: { value: string }) => h.value.toLowerCase() === "sec-ch-prefers-color-scheme";
	return [
		{ ...rule, headers: rule.headers.filter(h => !hint(h)) },
		{ source: "/admin/:path*", headers: rule.headers.filter(hint) },
	].filter(group => group.headers.length);
});
export default config;

// Enable calling `getCloudflareContext()` in `next dev`.
// See https://opennext.js.org/cloudflare/bindings#local-access-to-bindings.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
