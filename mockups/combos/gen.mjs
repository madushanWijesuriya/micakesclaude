// Throwaway generator for D2 combination mockups.
// Run: node mockups/combos/gen.mjs  → writes mockups/combos/01.html … NN.html
// Each combo = one theme (colours + fonts) + a pick of section parts.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = dirname(fileURLToPath(import.meta.url));
const IMG = "../../assets/raw";

// ---------- content (placeholders marked with .ph) ----------
const cakes = [
  { src: "cake-50", name: "Red heart cake with roses", alt: "Red heart-shaped birthday cake with cream roses" },
  { src: "cake-12", name: "Two-tier rose cake", alt: "Two-tier white cake with red and white roses" },
  { src: "cake-38", name: "Gym theme cake", alt: "Gym-themed birthday cake with dumbbell toppers" },
  { src: "cake-25", name: "Cream cake with red hearts", alt: "Cream cake with red hearts and gold pearls" },
];
const catImgs = ["cake-01", "cake-12", "cake-38", "cake-25"];
const wa = (cake) =>
  "https://wa.me/?text=" +
  encodeURIComponent(cake ? `Hi Mi Cakes, I'd like to order / ask the price of: ${cake}` : "Hi Mi Cakes, I'd like to order a cake.");
const WA_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2Z"/></svg>`;
const CTA = "Order / Ask price on WhatsApp";
const btn = (cake, cls = "") => `<a class="btn ${cls}" href="${wa(cake)}">${WA_ICON}${CTA}</a>`;
const TITLE = "Bringing your imaginations to life";

// ---------- themes ----------
const themes = {
  lavender: {
    label: "Lavender (Raleway, like the logo)",
    fonts: "family=Raleway:wght@300;400;600;800",
    head: "Raleway, sans-serif", headW: 800, body: "Raleway, sans-serif",
    bg: "#FCF8FC", surface: "#fff", alt: "#F0E4F0", ink: "#2E1838", accent: "#7B449C", soft: "#9C60A8",
    dark: "#7B449C", onDark: "#fff", btn: "#7B449C", btnInk: "#fff", btnHover: "#683689",
    btnDark: "#F6BAD8", btnDarkInk: "#43215A", r: "18px", br: "999px",
  },
  plum: {
    label: "Deep plum (Young Serif + Raleway)",
    fonts: "family=Young+Serif&family=Raleway:wght@400;600;700",
    head: '"Young Serif", serif', headW: 400, body: "Raleway, sans-serif",
    bg: "#fff", surface: "#fff", alt: "#F0E4F0", ink: "#2A1533", accent: "#43215A", soft: "#7B449C",
    dark: "#43215A", onDark: "#eedcf3", btn: "#7B449C", btnInk: "#fff", btnHover: "#43215A",
    btnDark: "#F6BAD8", btnDarkInk: "#43215A", r: "8px", br: "6px",
  },
  chat: {
    label: "WhatsApp (Nunito, green buttons)",
    fonts: "family=Nunito:wght@400;600;800;900",
    head: "Nunito, sans-serif", headW: 900, body: "Nunito, sans-serif",
    bg: "#F0E4F0", surface: "#fff", alt: "#fff", ink: "#33163F", accent: "#7B449C", soft: "#9C60A8",
    dark: "#7B449C", onDark: "#fff", btn: "#17733e", btnInk: "#fff", btnHover: "#105a30",
    btnDark: "#17733e", btnDarkInk: "#fff", r: "22px", br: "16px",
  },
  blush: {
    label: "Blush pink (Fredoka + Nunito, playful)",
    fonts: "family=Fredoka:wght@500;600&family=Nunito:wght@400;700",
    head: "Fredoka, sans-serif", headW: 600, body: "Nunito, sans-serif",
    bg: "#FDF0F6", surface: "#fff", alt: "#F6BAD8", ink: "#3A1A47", accent: "#7B449C", soft: "#9C60A8",
    dark: "#3A1A47", onDark: "#F6BAD8", btn: "#7B449C", btnInk: "#fff", btnHover: "#5f3279",
    btnDark: "#F6BAD8", btnDarkInk: "#3A1A47", r: "28px", br: "999px",
  },
  elegant: {
    label: "Elegant white (Cormorant + Raleway)",
    fonts: "family=Cormorant+Garamond:wght@500;600&family=Raleway:wght@400;600",
    head: '"Cormorant Garamond", serif', headW: 600, body: "Raleway, sans-serif",
    bg: "#fff", surface: "#fff", alt: "#FAF5FB", ink: "#2B1A33", accent: "#5A2F75", soft: "#9C60A8",
    dark: "#5A2F75", onDark: "#F0E4F0", btn: "#5A2F75", btnInk: "#fff", btnHover: "#7B449C",
    btnDark: "#F0E4F0", btnDarkInk: "#5A2F75", r: "4px", br: "4px",
  },
};

// ---------- parts ----------
const heroes = {
  layers: {
    label: "Hero: photo on cake-slice layers",
    html: () => `
<section class="h-layers" aria-labelledby="t"><div class="wrap">
  <div class="txt"><h1 id="t"><span class="lt">Bringing your imaginations</span><span class="hv">to life</span></h1>
  <p class="lede">Custom cakes made to your idea. Pick a design you like, send it to us on WhatsApp, and we'll quote you for your order.</p>${btn()}</div>
  <div class="slice"><img src="${IMG}/photos/cake-01.jpeg" alt="Pink and cream butterfly birthday cake">
    <svg viewBox="0 0 400 28" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h400v10c-25 14-50 14-75 0s-50-14-75 0-50 14-75 0-50-14-75 0-50 14-75 0-25-14-25 0Z" fill="#fff"/><path d="M0 10c25 14 50 14 75 0s50-14 75 0 50 14 75 0 50-14 75 0 50 14 75 0 25-14 25 0v18H0Z" fill="#9C60A8"/></svg>
    <i style="background:#F6BAD8;height:28px"></i><i style="background:#fff;height:14px"></i><i style="background:#D6A8D0;height:28px"></i><i style="background:#7B449C;height:12px"></i>
  </div>
</div></section>`,
  },
  strip: {
    label: "Hero: strip of real order photos",
    html: () => `
<section class="h-strip dark" aria-labelledby="t">
  <div class="strip">${["cake-01", "cake-50", "cake-12", "cake-38", "cake-25"].map((p) => `<img src="${IMG}/photos/${p}.jpeg" alt="">`).join("")}</div>
  <div class="wrap"><h1 id="t">${TITLE}</h1>
  <p>Every cake here was made for a real order. Show us the one you like, or tell us your own idea.</p>${btn(null, "on-dark")}</div>
</section>`,
  },
  chat: {
    label: "Hero: WhatsApp order chat",
    html: () => `
<section class="h-chat" aria-labelledby="t"><div class="wrap">
  <div><h1 id="t">${TITLE}</h1>
  <p class="lede">See a cake you love? Send it to us on WhatsApp. We'll ask your date and size, then quote your price.</p>${btn()}</div>
  <div class="phone" role="img" aria-label="Example WhatsApp order chat">
    <div class="top"><img src="${IMG}/logo/logo-main.png" alt=""><b>Mi Cakes</b></div>
    <div class="bub me pic"><img src="${IMG}/photos/cake-01.jpeg" alt=""></div>
    <div class="bub me">Hi Mi Cakes, I'd like to order this butterfly cake. What's the price?</div>
    <div class="bub them">Lovely choice! Which date do you need it, and for how many people?</div>
  </div>
</div></section>`,
  },
  full: {
    label: "Hero: one big full-width photo",
    html: () => `
<section class="h-full" aria-labelledby="t">
  <img src="${IMG}/photos/cake-50.jpeg" alt="Red heart birthday cake with roses and fairy lights">
  <div class="wrap"><div class="over"><h1 id="t">${TITLE}</h1>
  <p>Cakes made for your day, your way. Tell us your idea on WhatsApp.</p>${btn(null, "on-dark")}</div></div>
</section>`,
  },
};

const steps = {
  label: "How ordering works (3 steps)",
  html: () => `
<section class="steps-s alt" aria-labelledby="hw"><div class="wrap"><h2 id="hw">How ordering works</h2>
<ol class="steps">
  <li><b>Pick a cake</b>Choose one from our cakes, or bring your own idea.</li>
  <li><b>Message us on WhatsApp</b>The button sends us the cake's name for you.</li>
  <li><b>Get your price</b>We confirm the date, size and price with you in the chat.</li>
</ol></div></section>`,
};

const cats = {
  small: {
    label: "Categories: small photo cards",
    html: () => `
<section class="c-small alt" aria-labelledby="ct"><div class="wrap"><h2 id="ct">Browse cakes</h2>
<div class="cgrid">${catImgs.map((p, i) => `<a class="ccard" href="#"><img src="${IMG}/photos/${p}.jpeg" alt=""><span class="ph">Category ${i + 1}</span></a>`).join("")}</div></div></section>`,
  },
  overlay: {
    label: "Categories: big tiles, name on photo",
    html: () => `
<section class="c-over" aria-labelledby="ct"><div class="wrap"><h2 id="ct">Find your cake</h2>
<div class="tiles">${catImgs.map((p, i) => `<a class="tile" href="#"><img src="${IMG}/photos/${p}.jpeg" alt=""><span class="ph">Category ${i + 1}</span></a>`).join("")}</div></div></section>`,
  },
  chips: null, // chips live inside the cakes section (see below)
};

const cakeList = {
  grid: { label: "Cakes: even grid", cls: "k-grid" },
  masonry: { label: "Cakes: masonry wall", cls: "k-masonry" },
  row: { label: "Cakes: swipe row on mobile", cls: "k-row" },
};
const cakesHtml = (kind, withChips) => `
<section class="k ${kind === "masonry" ? "alt" : ""}" aria-labelledby="kt"><div class="wrap"><h2 id="kt">Recently made</h2>
${withChips ? `<div class="chips"><a class="chip on" href="#" aria-current="true">All</a>${[1, 2, 3].map((i) => `<a class="chip ph" href="#">Category ${i}</a>`).join("")}</div>` : `<p class="sub">Like one of these? Send it to us and we'll make yours.</p>`}
<div class="${cakeList[kind].cls}">${cakes
  .map((c) => `<div class="kcard"><img src="${IMG}/photos/${c.src}.jpeg" alt="${c.alt}"><p>${c.name}</p>${btn(c.name)}</div>`)
  .join("")}</div></div></section>`;

const reviews = {
  block: { label: "Reviews: quote blocks on colour" },
  serif: { label: "Reviews: big quotes" },
  bubbles: { label: "Reviews: chat bubbles" },
};
const reviewsHtml = (kind) => {
  const one = (i) =>
    kind === "bubbles"
      ? `<div class="bub them"><span class="ph">Customer review ${i} — owner to supply.</span><small class="ph">Name</small></div>`
      : `<blockquote><p class="ph">Customer review ${i} — owner to supply.</p><cite class="ph">Name</cite></blockquote>`;
  return `
<section class="r-${kind} ${kind === "block" ? "dark" : kind === "bubbles" ? "alt" : ""}" aria-labelledby="rt"><div class="wrap"><h2 id="rt">What customers say</h2>
<div class="quotes">${one(1)}${one(2)}</div></div></section>`;
};

// ---------- combos ----------
const combos = [
  { theme: "lavender", hero: "layers", cats: "small", cakes: "grid", reviews: "block", note: "= A (Layers)" },
  { theme: "plum", hero: "strip", cats: "overlay", cakes: "masonry", reviews: "serif", note: "= B (Cake wall)" },
  { theme: "chat", hero: "chat", steps: true, cats: "chips", cakes: "row", reviews: "bubbles", note: "= C (Chat)" },
  { theme: "plum", hero: "strip", steps: true, cats: "chips", cakes: "row", reviews: "bubbles", note: "B hero + C ordering flow" },
  { theme: "lavender", hero: "chat", steps: true, cats: "small", cakes: "grid", reviews: "block", note: "A look + C chat hero" },
  { theme: "chat", hero: "layers", steps: true, cats: "overlay", cakes: "row", reviews: "bubbles", note: "C look + A layers hero" },
  { theme: "blush", hero: "full", cats: "overlay", cakes: "masonry", reviews: "serif", note: "New: pink, playful, big photo" },
  { theme: "elegant", hero: "strip", cats: "small", cakes: "grid", reviews: "serif", note: "New: elegant white + B photo strip" },
  { theme: "blush", hero: "layers", steps: true, cats: "chips", cakes: "masonry", reviews: "bubbles", note: "Pink + A layers hero + C flow" },
  { theme: "elegant", hero: "full", steps: true, cats: "chips", cakes: "row", reviews: "block", note: "New: elegant + big photo + C flow" },
];

// ---------- css ----------
const css = (t) => `
:root{--bg:${t.bg};--surface:${t.surface};--alt:${t.alt};--ink:${t.ink};--accent:${t.accent};--soft:${t.soft};--dark:${t.dark};--on-dark:${t.onDark};
--btn:${t.btn};--btn-ink:${t.btnInk};--btn-h:${t.btnHover};--btn-d:${t.btnDark};--btn-d-ink:${t.btnDarkInk};--r:${t.r};--br:${t.br};
--head:${t.head};--headW:${t.headW};--body:${t.body}}
*{box-sizing:border-box}body{margin:0;font-family:var(--body);color:var(--ink);background:var(--bg);line-height:1.6;font-size:1.0625rem}
img{display:block;max-width:100%}a:focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:4px}
.dark a:focus-visible,.h-full a:focus-visible{outline-color:#fff}
.wrap{width:min(1120px,100% - 2rem);margin-inline:auto}
.note{background:#2b1a33;color:#fff;font-size:.8125rem;text-align:center;padding:.4rem 1rem}.note a{color:#F6BAD8}
.ph{font-style:italic}
h1,h2{font-family:var(--head);font-weight:var(--headW);line-height:1.1;color:var(--accent)}
h1{font-size:clamp(2.3rem,6vw,4.2rem);margin:0 0 1rem}h2{font-size:clamp(1.7rem,4vw,2.5rem);margin:0 0 1.5rem}
section{padding-block:4rem}.alt{background:var(--alt)}.dark{background:var(--dark);color:var(--on-dark)}.dark h1,.dark h2{color:#fff}
.sub{margin:-.75rem 0 2rem;max-width:60ch}.lede{font-size:1.125rem;max-width:38ch;margin:0 0 1.75rem}
.btn{display:inline-flex;align-items:center;gap:.5rem;background:var(--btn);color:var(--btn-ink);font-weight:700;text-decoration:none;padding:.85rem 1.3rem;border-radius:var(--br)}
.btn:hover{background:var(--btn-h)}.btn svg{width:20px;height:20px;flex:none}
.btn.on-dark{background:var(--btn-d);color:var(--btn-d-ink)}.btn.on-dark:hover{filter:brightness(1.08)}
header .wrap{display:flex;justify-content:space-between;align-items:center;padding-block:1rem;gap:1rem}header img{height:42px;width:auto}
header nav{display:flex;gap:1.25rem;font-weight:700;font-size:.9375rem}header nav a{color:var(--ink);text-decoration:none}
@media(max-width:700px){header nav{display:none}}
/* hero: layers */
.h-layers{padding-top:1.5rem;padding-bottom:0}.h-layers .wrap{display:grid;gap:2rem;align-items:end}
@media(min-width:860px){.h-layers .wrap{grid-template-columns:1fr 1fr}}
.h-layers .txt{padding-bottom:3rem}.h-layers h1 span{display:block}.h-layers .lt{font-weight:300;color:var(--soft)}
.slice img{border-radius:24px 24px 0 0;aspect-ratio:4/5;object-fit:cover;width:100%}.slice svg{display:block;width:100%;height:28px}.slice i{display:block}
/* hero: strip */
.h-strip{padding-top:0;padding-bottom:3rem}.strip{display:grid;grid-auto-flow:column;grid-auto-columns:42vw;gap:6px;overflow-x:auto;scroll-snap-type:x mandatory}
@media(min-width:800px){.strip{grid-auto-columns:1fr;overflow:visible}}
.strip img{aspect-ratio:3/4;object-fit:cover;width:100%;scroll-snap-align:start}.strip img:nth-child(even){margin-top:2.5rem}
.h-strip h1{margin-top:2rem;max-width:14ch}.h-strip p{max-width:46ch;margin:0 0 1.75rem;font-size:1.125rem}
/* hero: chat */
.h-chat .wrap{display:grid;gap:2.5rem;align-items:center}@media(min-width:860px){.h-chat .wrap{grid-template-columns:1.1fr .9fr}}
.phone{background:#fff;border-radius:28px;padding:1rem;max-width:380px;width:100%;margin-inline:auto;box-shadow:0 24px 48px -20px rgba(123,68,156,.45)}
.phone .top{display:flex;align-items:center;gap:.6rem;padding:.25rem .25rem .9rem;border-bottom:1px solid #F0E4F0;margin-bottom:.9rem}
.phone .top img{width:36px;height:36px;border-radius:50%}
.bub{max-width:82%;padding:.6rem .85rem;border-radius:16px;margin-bottom:.6rem;font-size:.95rem;line-height:1.45;color:#33163F}
.bub.me{margin-left:auto;background:#DCF5E3;border-bottom-right-radius:4px}.bub.pic{padding:.35rem}.bub.pic img{border-radius:12px;aspect-ratio:3/4;object-fit:cover}
.bub.them{background:#F0E4F0;border-bottom-left-radius:4px}.bub small{display:block;margin-top:.4rem;font-weight:700}
.phone .bub{opacity:0;transform:translateY(8px);animation:pop .4s ease-out forwards}
.phone .bub:nth-child(2){animation-delay:.2s}.phone .bub:nth-child(3){animation-delay:.9s}.phone .bub:nth-child(4){animation-delay:1.8s}
@keyframes pop{to{opacity:1;transform:none}}
/* hero: full */
.h-full{position:relative;padding:0;min-height:80vh;display:flex;align-items:flex-end;color:#fff}
.h-full>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.h-full::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(43,20,55,.85) 0%,rgba(43,20,55,.6) 55%,rgba(43,20,55,.1) 85%)}
.h-full .wrap{position:relative;z-index:1;padding-block:3rem}.h-full h1{color:#fff;max-width:14ch;text-shadow:0 2px 12px rgba(43,20,55,.6)}.h-full p{max-width:40ch;font-size:1.125rem;margin:0 0 1.75rem}
/* steps */
.steps{list-style:none;padding:0;margin:0;display:grid;gap:1.5rem;counter-reset:s}@media(min-width:760px){.steps{grid-template-columns:repeat(3,1fr)}}
.steps li{counter-increment:s;padding-left:3.25rem;position:relative}.steps b{display:block;font-size:1.125rem}
.steps li::before{content:counter(s);position:absolute;left:0;top:0;width:2.4rem;height:2.4rem;border-radius:50%;background:var(--surface);border:2px solid var(--accent);color:#5A2F75;font-weight:900;display:grid;place-items:center}
/* categories */
.cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:1rem}
.ccard{background:var(--surface);border-radius:var(--r);overflow:hidden;text-decoration:none;color:var(--ink)}
.ccard img{aspect-ratio:1;object-fit:cover;width:100%}.ccard span{display:block;padding:.75rem 1rem;font-weight:700}
.tiles{display:grid;gap:1rem;grid-template-columns:repeat(2,1fr)}@media(min-width:800px){.tiles{grid-template-columns:repeat(4,1fr)}}
.tile{position:relative;display:block;border-radius:var(--r);overflow:hidden;color:#fff;text-decoration:none}
.tile img{aspect-ratio:3/4;object-fit:cover;width:100%}
.tile span{position:absolute;inset:auto 0 0 0;padding:3.5rem 1rem 1rem;font-family:var(--head);font-weight:var(--headW);font-size:1.35rem;background:linear-gradient(transparent,rgba(43,20,55,.75) 40%,rgba(43,20,55,.95))}
.chips{display:flex;flex-wrap:wrap;gap:.6rem;margin-bottom:2rem}
.chip{background:var(--surface);border:2px solid #D6A8D0;border-radius:999px;padding:.45rem 1rem;text-decoration:none;color:var(--ink);font-weight:700}
.chip.on{background:var(--accent);border-color:var(--accent);color:#fff}
/* cakes */
.kcard{background:var(--surface);border-radius:var(--r);overflow:hidden;padding-bottom:1rem}
.kcard img{aspect-ratio:3/4;object-fit:cover;width:100%}.kcard p{font-weight:700;margin:.75rem 1rem .6rem}.kcard .btn{margin-inline:1rem;padding:.65rem 1rem;font-size:.9375rem}
.k-grid{display:grid;gap:1.5rem;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}
.k-masonry{columns:2 220px;column-gap:1rem}.k-masonry .kcard{break-inside:avoid;margin-bottom:1rem}.k-masonry .kcard:nth-child(odd) img{aspect-ratio:4/5}
.k-row{display:grid;grid-auto-flow:column;grid-auto-columns:78%;gap:1rem;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:1rem}
.k-row .kcard{scroll-snap-align:start}@media(min-width:760px){.k-row{grid-auto-flow:row;grid-template-columns:repeat(4,1fr);overflow:visible}}
/* reviews */
.quotes{display:grid;gap:1.5rem}@media(min-width:760px){.quotes{grid-template-columns:1fr 1fr}}
blockquote{margin:0}cite{display:block;font-style:normal;font-weight:700;margin-top:.5rem}
.r-block blockquote{padding:1.5rem;border-left:4px solid #F6BAD8;background:rgba(255,255,255,.1);border-radius:0 12px 12px 0}.r-block blockquote p{margin:0;font-size:1.125rem}
.r-serif blockquote p{margin:0;font-family:var(--head);font-weight:var(--headW);font-size:1.5rem;line-height:1.35;color:var(--accent)}
.r-bubbles .quotes{display:block}.r-bubbles .bub{max-width:520px;background:#fff;border:1px solid #D6A8D0;box-shadow:0 6px 16px -10px rgba(123,68,156,.5);font-size:1.0625rem;padding:1rem 1.2rem}
footer{background:var(--dark);color:var(--on-dark);padding-block:2.5rem}
footer .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1.5rem;align-items:center}footer p{margin:0}
@media(prefers-reduced-motion:reduce){.phone .bub{animation:none;opacity:1;transform:none}}
`;

// ---------- page ----------
const pad = (n) => String(n).padStart(2, "0");
const describe = (c) =>
  [themes[c.theme].label, heroes[c.hero].label, c.steps && steps.label, c.cats === "chips" ? "Categories: filter chips" : cats[c.cats].label, cakeList[c.cakes].label, reviews[c.reviews].label]
    .filter(Boolean)
    .join(" / ");

combos.forEach((c, i) => {
  const t = themes[c.theme];
  const n = pad(i + 1);
  const body = [
    heroes[c.hero].html(),
    c.steps ? steps.html() : "",
    c.cats !== "chips" ? cats[c.cats].html() : "",
    cakesHtml(c.cakes, c.cats === "chips"),
    reviewsHtml(c.reviews),
  ].join("\n");
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Combo ${n} · Mi Cakes mockup (throwaway)</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${t.fonts}&display=swap" rel="stylesheet">
<style>${css(t)}</style>
</head>
<body>
<div class="note">Combo ${n} — ${c.note}. Italic text is placeholder. <a href="index.html">All combos</a></div>
<header><div class="wrap"><img src="${IMG}/logo/logo-long.png" alt="Mi Cakes"><nav aria-label="Main"><a href="#kt">Cakes</a><a href="#">Gallery</a><a href="#">About</a><a href="#">Contact</a></nav></div></header>
<main>${body}</main>
<footer><div class="wrap"><p>Mi Cakes · <span class="ph">City / delivery areas</span> · <span class="ph">Hours</span></p>${btn(null, "on-dark")}</div></footer>
</body>
</html>
`;
  writeFileSync(join(OUT, `${n}.html`), html);
});

const index = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mi Cakes — combination mockups (D2, throwaway)</title>
<style>body{font-family:system-ui,sans-serif;max-width:720px;margin:3rem auto;padding:0 1rem;line-height:1.6;color:#2E1838}li{margin-bottom:1rem}a{color:#7B449C;font-weight:700}small{color:#5c4766}</style>
</head><body>
<h1>Combination mockups (D2)</h1>
<p>Throwaway. Each combo mixes one colour/font theme with different parts. Tell us the number you like, or mix: "07 colours + 03 hero".</p>
<ol>${combos.map((c, i) => `<li><a href="${pad(i + 1)}.html">Combo ${pad(i + 1)}</a> — ${c.note}<br><small>${describe(c)}</small></li>`).join("")}</ol>
<p><a href="../index.html">Back to mockups A, B, C</a></p>
</body></html>
`;
writeFileSync(join(OUT, "index.html"), index);
console.log(`wrote ${combos.length} combos + index.html to ${OUT}`);
