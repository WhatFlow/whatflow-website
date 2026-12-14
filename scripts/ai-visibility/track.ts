/**
 * AI visibility tracker: asks Claude, ChatGPT, Perplexity and Gemini the
 * buyer questions in prompts.ts (with web search on), records whether each
 * answer mentions WhatFlow, which competitors it names and which URLs it
 * cites, then writes a dated report.
 *
 *   npm run ai:track                       # every prompt, 3 runs, every engine with a key
 *   npm run ai:track -- --runs 1 --engines claude --prompts best-whatsapp-app
 *   npm run ai:track -- --report           # rebuild the report from saved runs only
 *
 * Keys come from the environment (or .env): ANTHROPIC_API_KEY,
 * OPENAI_API_KEY, PERPLEXITY_API_KEY, GEMINI_API_KEY. Engines without a key
 * are skipped. Model overrides: CLAUDE_MODEL, OPENAI_MODEL, PERPLEXITY_MODEL,
 * GEMINI_MODEL.
 *
 * Answers vary from run to run, so the number that matters is the mention
 * rate across runs, not where WhatFlow appears in any one answer.
 */
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { ENGINES } from "./engines";
import { BRAND_DOMAINS, BRAND_PATTERN, COMPETITORS, PROMPTS } from "./prompts";

const root = join(import.meta.dirname, "..", "..");
const outDir = join(root, "content", "ai-visibility");
const runsDir = join(outDir, "runs");

export type RunRecord = {
	at: string;
	engine: string;
	model: string;
	promptId: string;
	topic: string;
	run: number;
	mentioned: boolean;
	/** 1 = WhatFlow was the first app named; null when not mentioned. */
	position: number | null;
	citedOwnSite: boolean;
	competitors: string[];
	citations: string[];
	answer: string;
	error?: string;
};

/** Finds which brands an answer names, in order of first appearance. */
export function analyse(answer: string, citations: string[]) {
	const hits: { name: string; index: number }[] = [];
	const own = answer.search(BRAND_PATTERN);
	if (own >= 0) hits.push({ name: "WhatFlow", index: own });
	for (const c of COMPETITORS) {
		const i = answer.search(c.pattern);
		if (i >= 0) hits.push({ name: c.name, index: i });
	}
	hits.sort((a, b) => a.index - b.index);
	const pos = hits.findIndex((h) => h.name === "WhatFlow");
	return {
		mentioned: own >= 0,
		position: pos >= 0 ? pos + 1 : null,
		citedOwnSite: citations.some((u) => BRAND_DOMAINS.some((d) => u.toLowerCase().includes(d))),
		competitors: hits.filter((h) => h.name !== "WhatFlow").map((h) => h.name),
	};
}

function loadDotEnv() {
	const file = join(root, ".env");
	if (!existsSync(file)) return;
	for (const line of readFileSync(file, "utf8").split("\n")) {
		const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
		if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
	}
}

async function pool<T>(items: T[], size: number, fn: (item: T) => Promise<void>) {
	let next = 0;
	const workers = Array.from({ length: Math.min(size, items.length) }, async () => {
		while (next < items.length) await fn(items[next++]);
	});
	await Promise.all(workers);
}

const pct = (n: number, d: number) => (d ? `${Math.round((100 * n) / d)}%` : "–");

function domain(url: string) {
	try {
		return new URL(url).hostname.replace(/^www\./, "");
	} catch {
		return url; // Gemini gives bare domains
	}
}

export function buildReport(records: RunRecord[], date: string): string {
	const ok = records.filter((r) => !r.error);
	// Brand questions name WhatFlow by design, so they are left out of the rates.
	const ranked = ok.filter((r) => r.topic !== "brand");
	const engines = [...new Set(ok.map((r) => r.engine))];
	const lines: string[] = [`# AI visibility report: ${date}`, ""];
	const failed = records.length - ok.length;
	lines.push(
		`${ok.length} answers across ${engines.length} engine(s)${failed ? `, ${failed} failed` : ""}. ` +
			"Mention rate = share of non-brand answers that name WhatFlow (questions that already say \"WhatFlow\" are excluded). Answers vary between runs, so compare rates over time rather than single answers.",
		"",
		"## Mention rate by engine",
		"",
		"| Engine | Model | Answers | Mentions WhatFlow | Cites whatflow.io or our listing | Avg position when named |",
		"|---|---|---|---|---|---|",
	);
	for (const e of engines) {
		const rs = ranked.filter((r) => r.engine === e);
		if (!rs.length) continue;
		const named = rs.filter((r) => r.mentioned);
		const avg = named.length ? (named.reduce((s, r) => s + (r.position ?? 0), 0) / named.length).toFixed(1) : "–";
		lines.push(`| ${e} | ${rs[0].model} | ${rs.length} | ${pct(named.length, rs.length)} | ${pct(rs.filter((r) => r.citedOwnSite).length, rs.length)} | ${avg} |`);
	}

	lines.push("", "## Mention rate by question", "", `| Question | Topic | ${engines.join(" | ")} |`, `|---|---|${engines.map(() => "---").join("|")}|`);
	for (const p of PROMPTS) {
		const rs = ok.filter((r) => r.promptId === p.id);
		if (!rs.length) continue;
		const cells = engines.map((e) => {
			const er = rs.filter((r) => r.engine === e);
			return er.length ? `${er.filter((r) => r.mentioned).length}/${er.length}` : "–";
		});
		lines.push(`| ${p.text} | ${p.topic} | ${cells.join(" | ")} |`);
	}

	const share = new Map<string, number>();
	for (const r of ranked) for (const c of r.mentioned ? ["WhatFlow", ...r.competitors] : r.competitors) share.set(c, (share.get(c) ?? 0) + 1);
	lines.push("", "## Brands named (share of all answers)", "", "| Brand | Answers naming it |", "|---|---|");
	for (const [name, n] of [...share].sort((a, b) => b[1] - a[1])) lines.push(`| ${name === "WhatFlow" ? "**WhatFlow**" : name} | ${pct(n, ranked.length)} |`);

	const domains = new Map<string, number>();
	for (const r of ok) for (const d of new Set(r.citations.map(domain))) domains.set(d, (domains.get(d) ?? 0) + 1);
	lines.push(
		"",
		"## Most-cited sources",
		"",
		"These are the pages AI engines lean on for these questions. Where WhatFlow is missing from a cited list or review site, that page is an outreach target.",
		"",
		"| Domain | Answers citing it |",
		"|---|---|",
	);
	for (const [d, n] of [...domains].sort((a, b) => b[1] - a[1]).slice(0, 25)) lines.push(`| ${d} | ${n} |`);

	const brand = ok.filter((r) => r.topic === "brand");
	if (brand.length) {
		lines.push("", "## How engines describe WhatFlow", "", "Check these for wrong facts (pricing, which app has which rating, linked-device vs official API).", "");
		for (const r of brand) lines.push(`### ${r.engine}: ${r.promptId} (run ${r.run})`, "", r.answer.trim().slice(0, 1500), "");
	}
	if (failed) {
		lines.push("", "## Failed calls", "");
		for (const r of records.filter((x) => x.error)) lines.push(`- ${r.engine} / ${r.promptId}: ${r.error}`);
	}
	return lines.join("\n") + "\n";
}

async function main() {
	const { values } = parseArgs({
		options: {
			runs: { type: "string", default: "3" },
			engines: { type: "string" },
			prompts: { type: "string" },
			concurrency: { type: "string", default: "4" },
			report: { type: "boolean", default: false },
			date: { type: "string" },
		},
	});
	loadDotEnv();
	const date = values.date ?? new Date().toISOString().slice(0, 10);
	const runFile = join(runsDir, `${date}.jsonl`);
	mkdirSync(runsDir, { recursive: true });

	if (!values.report) {
		const wantEngines = values.engines?.split(",").map((s) => s.trim());
		const engines = ENGINES.filter((e) => !wantEngines || wantEngines.includes(e.id));
		const ready = engines.filter((e) => process.env[e.keyVar]);
		for (const e of engines) if (!process.env[e.keyVar]) console.log(`skip ${e.id}: ${e.keyVar} is not set`);
		if (!ready.length) throw new Error("No engine has an API key. Set at least one of: " + ENGINES.map((e) => e.keyVar).join(", "));

		const wantPrompts = values.prompts?.split(",").map((s) => s.trim());
		const prompts = PROMPTS.filter((p) => !wantPrompts || wantPrompts.includes(p.id));
		const runs = Math.max(1, Number(values.runs));
		const jobs = ready.flatMap((engine) => prompts.flatMap((prompt) => Array.from({ length: runs }, (_, i) => ({ engine, prompt, run: i + 1 }))));
		console.log(`Asking ${jobs.length} questions (${ready.map((e) => e.id).join(", ")} × ${prompts.length} prompts × ${runs} runs)…`);

		let done = 0;
		await pool(jobs, Math.max(1, Number(values.concurrency)), async ({ engine, prompt, run }) => {
			const base = { at: new Date().toISOString(), engine: engine.id, promptId: prompt.id, topic: prompt.topic, run };
			let record: RunRecord;
			try {
				const a = await engine.ask(prompt.text);
				record = { ...base, model: a.model, ...analyse(a.text, a.citations), citations: a.citations, answer: a.text };
			} catch (err) {
				record = { ...base, model: "", mentioned: false, position: null, citedOwnSite: false, competitors: [], citations: [], answer: "", error: String((err as Error).message ?? err) };
			}
			appendFileSync(runFile, JSON.stringify(record) + "\n");
			done++;
			const mark = record.error ? "ERR" : record.mentioned ? `yes #${record.position}` : "no";
			console.log(`[${done}/${jobs.length}] ${engine.id} ${prompt.id} run ${run}: ${mark}`);
		});
	}

	if (!existsSync(runFile)) throw new Error(`No saved runs for ${date} in ${runsDir}`);
	const records: RunRecord[] = readFileSync(runFile, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l));
	const reportFile = join(outDir, `report-${date}.md`);
	writeFileSync(reportFile, buildReport(records, date));
	writeFileSync(join(outDir, "history.csv"), historyCsv());
	console.log(`\nReport: ${reportFile}`);
}

/** One row per day and engine, so trends are easy to chart. */
function historyCsv(): string {
	const rows = ["date,engine,answers,mention_rate,own_site_cited_rate"];
	for (const f of readdirSync(runsDir).filter((n) => n.endsWith(".jsonl")).sort()) {
		const day = f.replace(".jsonl", "");
		const recs: RunRecord[] = readFileSync(join(runsDir, f), "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l));
		const ok = recs.filter((r) => !r.error && r.topic !== "brand");
		for (const e of [...new Set(ok.map((r) => r.engine))]) {
			const rs = ok.filter((r) => r.engine === e);
			const rate = (n: number) => (n / rs.length).toFixed(3);
			rows.push(`${day},${e},${rs.length},${rate(rs.filter((r) => r.mentioned).length)},${rate(rs.filter((r) => r.citedOwnSite).length)}`);
		}
	}
	return rows.join("\n") + "\n";
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop()!)) {
	main().catch((err) => {
		console.error(err instanceof Error ? err.message : err);
		process.exit(1);
	});
}
