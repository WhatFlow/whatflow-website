import { writeFileSync } from "node:fs";
const green = "#20dc77",
	lime = "#baf562",
	mint = "#e3ffda",
	gold = "#ffda46",
	white = "#fffaf0",
	ink = "#10251c";
const path = (d, f = "none") => `<path fill="${f}" d="${d}"/>`;
const box = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const dot = (x, y, r, f = ink) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const move = (name, art) => `<g class="${name}">${art}</g>`;
const star = (x, y, k, f = lime) =>
	`<g transform="translate(${x} ${y}) scale(${k})">${path("M-4-16Q0-24 4-16L7-8Q8-7 16-4Q24 0 16 4L8 7Q7 8 4 16Q0 24-4 16L-7 8Q-8 7-16 4Q-24 0-16-4L-8-7Z", f)}</g>`;
const glint = move("shine", star(93, 23, 0.62, gold) + star(18, 84, 0.45, white));
const face = dot(49, 61, 2) + dot(70, 61, 2) + path("M54 68q6 8 12 0");
const chat = path("M19 73C-8 23 78-3 102 39C123 77 77 101 42 89L15 96Z", mint);
const check = path("M36 61l10-10 10 10 23-25 10 9-32 35Z", green);
const wheels = dot(43, 85, 8, white) + dot(84, 85, 8, white);
const designs = {
	bag:
		path("M27 38H91L99 94Q99 100 90 100H26Q18 100 19 93Z", green) +
		path("M42 45V33a17 17 0 0 1 34 0v12") +
		face +
		glint,
	confirmed: chat + move("jump", check) + glint,
	music:
		move(
			"rock",
			path("M42 69V31L87 21V68C87 82 62 86 62 71Q62 58 78 61V39L51 45V78C51 94 26 95 26 81Q26 68 42 69Z", green),
		) + move("shine", path("M23 38q-11 10-5 25M31 43q-7 8-4 15M97 41q9 9 4 22") + star(86, 92, 0.55, gold)),
	delivery:
		box(20, 35, 52, 45, 6, green) +
		path("M72 47h16l16 19v14H72Z", lime) +
		path("M80 53h6l9 12H80Z", white) +
		wheels +
		move("dash", path("M9 47h26M15 57h25M10 67h19")) +
		star(63, 29, 0.7, gold),
	broadcast:
		path("M40 61l12 31q6 8 15-1L54 58Z", gold) +
		path("M20 46L42 43L80 21V85L42 66H20Q7 56 20 46Z", green) +
		path("M42 43V66") +
		box(75, 19, 9, 69, 4, mint) +
		move("dash", path("M94 39l7-7M95 52h12M94 66l8 6")),
	review:
		path("M59 14Q64 13 74 39L99 43Q108 45 86 67L90 91Q89 100 60 84L33 97Q25 98 33 67L15 49Q11 41 45 39Z", gold) +
		face +
		glint,
	gift:
		box(26, 46, 68, 50, 7, mint) +
		box(21, 39, 78, 18, 4, green) +
		box(53, 40, 14, 56, 1, gold) +
		move("rock", path("M60 39C43-7 10 32 60 39C79-9 111 34 60 39Z", green)) +
		glint,
	switches:
		box(19, 20, 82, 79, 19, mint) +
		box(31, 32, 58, 21, 11, green) +
		box(31, 65, 58, 21, 11, green) +
		move("toggle", dot(43, 42, 7, white)) +
		move("back", dot(77, 75, 7, white)) +
		glint,
	receipt:
		path("M29 99V21H91V99L81 91L70 99L59 91L49 99L39 91Z", mint) +
		path("M41 36h35M41 47h21M41 58h30") +
		move("jump", dot(83, 77, 21, green) + path("M72 77l7 7 14-15")) +
		glint,
	lock:
		path("M34 51V39a26 26 0 0 1 52 0v12H75V39a15 15 0 0 0-30 0v12Z", lime) +
		box(23, 44, 74, 54, 12, green) +
		path("M56 72a8 8 0 1 1 8 0l2 12H54Z", ink) +
		glint,
	chat:
		chat +
		move("jump", dot(40, 58, 6, green)) +
		move("jump late", dot(60, 58, 6, green)) +
		move("jump later", dot(80, 58, 6, green)) +
		glint,
	form:
		box(25, 22, 69, 80, 8, mint) +
		box(42, 15, 34, 15, 6, green) +
		path("M58 47h22M58 66h22M58 84h22") +
		move("jump", path("M34 46l5 5 10-11M34 65l5 5 10-11M34 83l5 5 10-11")) +
		glint,
	parcel:
		path("M17 36L59 15 103 36V81L59 104 17 81Z", green) +
		path("M17 36L59 58 103 36 59 15Z", mint) +
		path("M59 58V104") +
		path("M32 29L75 50V68L87 62V44L44 23Z", gold) +
		glint,
	flow:
		path("M37 34H81V85H35V34", mint) +
		box(18, 18, 34, 32, 9, green) +
		box(65, 68, 34, 32, 9, green) +
		move("jump", dot(81, 34, 13, gold) + dot(35, 85, 13, lime)) +
		path("M74 34h14M81 27v14M29 85l4 4 8-9"),
	spark:
		star(52, 66, 1.89, green) +
		move("shine", star(86, 30, 0.8, gold) + dot(25, 25, 7, lime) + path("M87 86L102 70 106 94Z", lime)),
	chart:
		box(19, 65, 19, 31, 4, lime) +
		box(50, 51, 19, 45, 4, green) +
		box(81, 37, 19, 59, 4, mint) +
		move("jump", path("M17 50L42 30 56 37 88 14M69 14H88V28")),
	learn:
		chat +
		path("M37 51V70L60 82 84 70V51Z", green) +
		path("M21 48L60 28 99 48 60 67Z", green) +
		move("rock", path("M60 47L83 55V77") + dot(83, 78, 5, gold)) +
		glint,
	party:
		path("M20 98L36 41 80 81Z", gold) +
		path("M29 68L50 89 62 86 33 57Z", green) +
		path("M36 41C49 29 94 69 80 81Q51 80 36 41Z", mint) +
		move(
			"jump",
			path("M56 54Q71 15 57 18Q48 21 60 29M68 58Q97 40 101 57") +
				star(87, 26, 0.8, green) +
				dot(94, 83, 6, lime) +
				dot(29, 26, 6, green),
		),
};
const css = `@media(prefers-reduced-motion:no-preference){
g{transform-box:fill-box;transform-origin:center}
.body{animation:rock 4s ease-in-out infinite}
.jump{animation:jump 3.4s ease-in-out infinite}
.shine{animation:shine 3s ease-in-out infinite}
.rock{animation:rock 2.8s ease-in-out infinite}
.dash{animation:dash 2s ease-out infinite}
.toggle{animation:toggle 4s ease-in-out infinite}
.back{animation:toggle 4s ease-in-out infinite reverse;--shift:-34px}
.late{animation-delay:.12s}.later{animation-delay:.24s}
@keyframes rock{0%,38%,100%{transform:none}12%{transform:rotate(-7deg) translateY(-3px)}24%{transform:rotate(5deg)}}
@keyframes jump{0%,30%,100%{transform:none}14%{transform:translateY(-7px)}}
@keyframes shine{0%,48%,100%{transform:none}18%{transform:scale(.86);opacity:.55}31%{transform:scale(1.08)}}
@keyframes dash{0%,45%,100%{transform:none}21%{transform:translateX(6px);opacity:.3}}
@keyframes toggle{0%,20%,80%,100%{transform:none}30%,70%{transform:translateX(var(--shift,34px))}}
}`;
for (const [name, art] of Object.entries(designs)) {
	writeFileSync(
		`public/brand/stickers/${name}.svg`,
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
<style>${css}</style>
<g class="body" stroke="${ink}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">${art}</g>
</svg>\n`,
	);
}

writeFileSync(
	"public/brand/stickers/index.html",
	`<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>WhatFlow • Motion stickers</title>
<style>
body{background:#fffaf0;color:#071e17;font:600 16px Arial,sans-serif;margin:5vw auto;width:min(90%,1120px)}
h1{font-size:clamp(36px,6vw,74px);line-height:1;letter-spacing:-.06em;margin:22px 0}
b{display:inline-block;transform:rotate(-2deg);background:#20dc77;border:2px solid;padding:6px 12px;box-shadow:3px 3px}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(140px,40%),1fr));gap:14px;margin-top:32px}
a{display:grid;justify-items:center;padding:12px 0 18px;background:white;color:inherit;text-decoration:none;border:2px solid;border-radius:18px;box-shadow:3px 3px;text-transform:capitalize}
a:hover,a:focus-visible{background:#e3ffda}img{width:min(112px,95%);filter:drop-shadow(2px 3px 0 #10251c)}
</style>
<b>WhatFlow</b><h1>Motion stickers</h1>
Select a sticker to download its animated SVG.
<main>${Object.keys(designs)
		.map((name) => `<a href="${name}.svg" download><img alt="" src="${name}.svg">${name}</a>`)
		.join("\n")}</main></html>\n`,
);
