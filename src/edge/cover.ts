// Only public, static CMS covers qualify. Keep the original URL for other media.
const coverPath = /^\/api\/media\/file\/(?:blog|compare)-[a-z0-9_-]+\.webp$/i;

export function cardSources(src?: string) {
	const path = src?.replace(/^https:\/\/whatflow\.io\//, "/");
	if (!path || !coverPath.test(path)) return undefined;
	return `${path}?wf-card=640 640w, ${path}?wf-card=800 800w, ${path} 1200w`;
}

export function isCardRequest(request: Request) {
	const url = new URL(request.url);
	return request.method === "GET" && coverPath.test(url.pathname) && ["?wf-card=640", "?wf-card=800"].includes(url.search);
}

export async function serveCard(request: Request, images: ImagesBinding, context: ExecutionContext,
	read: (source: Request) => Promise<Response>) {
	const cache = await caches.open("whatflow-card-v1");
	const key = new Request(request.url);
	const hit = await cache.match(key);
	if (hit) return hit;

	// Fetch anonymously even when a signed-in editor is viewing the public site.
	const url = new URL(request.url);
	const width = url.search === "?wf-card=640" ? 640 : 800;
	url.search = "";
	const original = await read(new Request(url));
	if (original.status !== 200 || !original.body || !original.headers.get("Content-Type")?.startsWith("image/webp")) return original;
	try {
		const result = await images.input(original.clone().body!)
			.transform({ width, fit: "scale-down" })
			.output({ format: "image/webp", quality: 80 });
		const bytes = await result.response().arrayBuffer();
		if (!bytes.byteLength || bytes.byteLength >= Number(original.headers.get("Content-Length") || Infinity)) return original;
		const card = new Response(bytes, { headers: {
			"Content-Type": "image/webp",
			"Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
			"X-Content-Type-Options": "nosniff",
		} });
		context.waitUntil(cache.put(key, card.clone()).catch(() => console.warn("Card cache unavailable")));
		return card;
	} catch {
		return original;
	}
}
