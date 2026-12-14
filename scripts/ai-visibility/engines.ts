/**
 * One adapter per AI engine. Each asks a question with web search turned on
 * and returns the answer text plus the URLs it cited.
 *
 * API answers are a proxy for what people see in the consumer apps: the apps
 * add memory, location and their own system prompts. Track trends, not
 * single answers.
 */
import Anthropic from "@anthropic-ai/sdk";

export type EngineAnswer = { text: string; citations: string[]; model: string };
export type Engine = {
	id: string;
	/** Env var that must be set for this engine to run. */
	keyVar: string;
	ask: (question: string) => Promise<EngineAnswer>;
};

const env = (name: string) => process.env[name]?.trim() || undefined;
const unique = (urls: string[]) => [...new Set(urls.filter(Boolean))];

async function postJson(url: string, headers: Record<string, string>, body: unknown): Promise<any> { // eslint-disable-line @typescript-eslint/no-explicit-any
	const res = await fetch(url, {
		method: "POST",
		headers: { "content-type": "application/json", ...headers },
		body: JSON.stringify(body),
	});
	const text = await res.text();
	if (!res.ok) throw new Error(`${new URL(url).host} ${res.status}: ${text.slice(0, 300)}`);
	return JSON.parse(text);
}

// Claude (web search runs on Brave). Uses the Anthropic SDK.
const claude: Engine = {
	id: "claude",
	keyVar: "ANTHROPIC_API_KEY",
	async ask(question) {
		const client = new Anthropic();
		const model = env("CLAUDE_MODEL") ?? "claude-opus-5-5";
		const messages: Anthropic.MessageParam[] = [{ role: "user", content: question }];
		let response!: Anthropic.Message;
		// Server-side web search can pause a long turn; resume it a few times.
		for (let i = 0; i < 4; i++) {
			response = await client.messages.create({
				model,
				max_tokens: 16000,
				output_config: { effort: "medium" },
				tools: [{ type: "web_search_20260209", name: "web_search", max_uses: 5 }],
				messages,
			});
			if (response.stop_reason !== "pause_turn") break;
			messages.push({ role: "assistant", content: response.content });
		}
		if (response.stop_reason === "refusal") throw new Error("claude refused the question");
		const text: string[] = [];
		const citations: string[] = [];
		for (const block of response.content) {
			if (block.type !== "text") continue;
			text.push(block.text);
			for (const c of block.citations ?? []) if (c.type === "web_search_result_location") citations.push(c.url);
		}
		return { text: text.join(""), citations: unique(citations), model };
	},
};

// ChatGPT: OpenAI Responses API with the web_search tool.
const openai: Engine = {
	id: "chatgpt",
	keyVar: "OPENAI_API_KEY",
	async ask(question) {
		const model = env("OPENAI_MODEL") ?? "gpt-5";
		const data = await postJson(
			"https://api.openai.com/v1/responses",
			{ authorization: `Bearer ${env("OPENAI_API_KEY")}` },
			{ model, input: question, tools: [{ type: "web_search" }] },
		);
		const text: string[] = [];
		const citations: string[] = [];
		for (const item of data.output ?? []) {
			if (item.type !== "message") continue;
			for (const part of item.content ?? []) {
				if (part.type !== "output_text") continue;
				text.push(part.text);
				for (const a of part.annotations ?? []) if (a.type === "url_citation") citations.push(a.url);
			}
		}
		return { text: text.join("\n"), citations: unique(citations), model: data.model ?? model };
	},
};

// Perplexity: Sonar chat completions (search is built in).
const perplexity: Engine = {
	id: "perplexity",
	keyVar: "PERPLEXITY_API_KEY",
	async ask(question) {
		const model = env("PERPLEXITY_MODEL") ?? "sonar";
		const data = await postJson(
			"https://api.perplexity.ai/chat/completions",
			{ authorization: `Bearer ${env("PERPLEXITY_API_KEY")}` },
			{ model, messages: [{ role: "user", content: question }] },
		);
		const citations: string[] = [
			...(data.citations ?? []),
			...(data.search_results ?? []).map((r: { url?: string }) => r.url ?? ""),
		];
		return { text: data.choices?.[0]?.message?.content ?? "", citations: unique(citations), model: data.model ?? model };
	},
};

// Gemini: generateContent with Google Search grounding.
const gemini: Engine = {
	id: "gemini",
	keyVar: "GEMINI_API_KEY",
	async ask(question) {
		const model = env("GEMINI_MODEL") ?? "gemini-2.5-flash";
		const data = await postJson(
			`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
			{ "x-goog-api-key": env("GEMINI_API_KEY")! },
			{ contents: [{ role: "user", parts: [{ text: question }] }], tools: [{ google_search: {} }] },
		);
		const candidate = data.candidates?.[0];
		const text = (candidate?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? "").join("");
		// Grounding URIs are Google redirect links; the title holds the source domain.
		const citations = (candidate?.groundingMetadata?.groundingChunks ?? []).map(
			(c: { web?: { uri?: string; title?: string } }) => c.web?.title ?? c.web?.uri ?? "",
		);
		return { text, citations: unique(citations), model };
	},
};

export const ENGINES: Engine[] = [claude, openai, perplexity, gemini];
