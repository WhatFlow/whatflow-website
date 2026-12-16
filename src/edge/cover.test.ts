import assert from "node:assert/strict";
import { test } from "node:test";
import { cardSources, isCardRequest, serveCard } from "./cover";

const path = "/api/media/file/blog-test.webp";
const url = "https://whatflow.io" + path;
test("only known public WebP covers and preset sizes qualify", () => {
	assert.equal(cardSources(url), cardSources(path));
	assert.match(cardSources(path)!, /640w, .*800w, .*1200w$/);
	for (const invalid of [url + "?draft=1", "https://example.com" + path, "/api/media/file/customer.webp", path + ".gif"]) {
		assert.equal(cardSources(invalid), undefined);
	}
	for (const invalid of ["", "?wf-card=120", "?wf-card=640&preview=1"]) {
		assert.equal(isCardRequest(new Request(url + invalid)), false);
	}
	assert.equal(isCardRequest(new Request(url + "?wf-card=800", { method: "POST" })), false);
});

test("card reads omit credentials, cache by width and fall back to the intact original", async t => {
	const entries = new Map<string, Response>();
	const storage = {
		open: async () => ({
			match: async (req: Request) => entries.get(req.url)?.clone(),
			put: async (req: Request, res: Response) => entries.set(req.url, res),
		}),
	};
	const old = Object.getOwnPropertyDescriptor(globalThis, "caches");
	Object.defineProperty(globalThis, "caches", { configurable: true, value: storage });
	t.after(() => {
		if (old) Object.defineProperty(globalThis, "caches", old);
		else Reflect.deleteProperty(globalThis, "caches");
	});
	let reads = 0;
	const get = (width: number) => serveCard(
		new Request(url + "?wf-card=" + width, { headers: { cookie: "preview=1" } }),
		{ input: () => ({ transform: ({width}: {width: number}) => ({
			output: async () => {
				if (width === 800) throw new Error("unavailable");
				return { response: () => new Response("small") };
			},
		}) }) } as unknown as ImagesBinding,
		{ waitUntil() {} } as unknown as ExecutionContext,
		async request => {
			reads++;
			assert.equal(request.url, url);
			assert.equal(request.headers.has("cookie"), false);
			return new Response("original", { headers: { "content-type": "image/webp", "content-length": "8" } });
		},
	);
	assert.equal(await (await get(640)).text(), "small");
	assert.equal(await (await get(640)).text(), "small");
	assert.equal(reads, 1);
	assert.equal(await (await get(800)).text(), "original");
	assert.equal(entries.size, 1);
});
