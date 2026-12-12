/**
 * Server-side meta/content injection for the static public pages.
 *
 * Same idea as renderColumnPost.js, but for the evergreen marketing routes.
 * The SPA shell ships one hard-coded <title>/description and a canonical that
 * points at the homepage, so every page looked like a contentless duplicate of
 * `/` to crawlers that do not run JS (Naver's Yeti in particular). This swaps
 * in per-route title/description/canonical/OG, injects WebPage + BreadcrumbList
 * JSON-LD with real publish/modify dates, and pre-fills #root with the page's
 * own CMS copy so there is something to read before React mounts.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { attr, text, jsonForScript } from "./html.js";
import { defaults } from "../../shared/content-defaults.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INDEX_HTML = path.join(__dirname, "..", "..", "dist", "index.html");
const SITE_URL = "https://univerlabmedia.co.kr";
const SITE_NAME = "유니버랩 미디어";
// The site went live with the initial deploy. Used as datePublished for the
// evergreen pages; dateModified comes from the CMS row's updated_at.
const SITE_PUBLISHED = "2026-06-28T00:00:00+09:00";

/** Routes rendered from a single content key. `nav` ones are cross-linked. */
const ROUTES = {
  "/": { key: "home", type: "WebPage", name: "홈", nav: true },
  "/company": { key: "company", type: "AboutPage", name: "회사 소개", nav: true },
  "/service": { key: "service", type: "WebPage", name: "서비스 소개", nav: true },
  "/portfolio": {
    key: "portfolio",
    type: "CollectionPage",
    name: "제작 사례",
    nav: true,
  },
  "/column": {
    key: "column",
    type: "CollectionPage",
    name: "칼럼",
    nav: true,
  },
  "/pricing": { key: "pricing", type: "WebPage", name: "가격 안내", nav: true },
  "/contact": {
    key: "contact",
    type: "ContactPage",
    name: "문의하기",
    nav: true,
  },
  // Legal pages have no CMS blob; their copy lives in src/pages/Legal.jsx.
  "/policy": {
    key: "global",
    type: "WebPage",
    name: "이용약관",
    seo: {
      title: "이용약관",
      description:
        "유니버랩 미디어 웹사이트 및 영상 제작 서비스 이용약관입니다.",
    },
  },
  "/privacy": {
    key: "global",
    type: "WebPage",
    name: "개인정보처리방침",
    seo: {
      title: "개인정보처리방침",
      description:
        "유니버랩 미디어가 수집하는 개인정보의 항목, 이용 목적, 보유 기간 및 정보주체의 권리를 안내합니다.",
    },
  },
};

/** Content key a route needs loaded from the CMS, or null if not ours. */
export function contentKeyForPath(pathname) {
  if (ROUTES[pathname]) return ROUTES[pathname].key;
  if (/^\/service\/[^/]+$/.test(pathname)) return "serviceDetail";
  return null;
}

/** Other content keys a route's prerender borrows from (the FAQ lives on home). */
export function extraKeysForPath(pathname) {
  return pathname === "/contact" ? ["home"] : [];
}

let templateCache = null;
function template() {
  if (templateCache !== null) return templateCache;
  try {
    templateCache = fs.readFileSync(INDEX_HTML, "utf8");
  } catch {
    templateCache = "";
  }
  return templateCache;
}

const HEADING_KEYS = new Set(["headline", "title"]);
const PARA_KEYS = new Set(["subhead", "body", "desc", "description", "closing"]);
const IMG_RE = /\.(png|jpe?g|webp|avif|gif)$/i;
const MAX_BLOCKS = 24;
const MAX_IMAGES = 8;

/**
 * Walk a page's content blob collecting headings, paragraphs and images so the
 * pre-rendered body reflects what the page actually says.
 */
function harvest(node, out, depth = 0) {
  if (!node || depth > 6) return;
  if (Array.isArray(node)) {
    for (const v of node.slice(0, 12)) harvest(v, out, depth + 1);
    return;
  }
  if (typeof node !== "object") return;

  // Images live on the object that also carries their label.
  const alt = node.title || node.name || node.headline || "";
  if (out.images.length < MAX_IMAGES) {
    if (typeof node.src === "string" && IMG_RE.test(node.src)) {
      out.images.push({ src: node.src, alt });
    } else if (typeof node.videoId === "string" && node.videoId) {
      out.images.push({
        src: `https://img.youtube.com/vi/${node.videoId}/hqdefault.jpg`,
        alt,
      });
    }
  }

  for (const [k, v] of Object.entries(node)) {
    if (k === "seo") continue;
    if (typeof v === "string") {
      const s = v.trim();
      if (!s || out.blocks.length >= MAX_BLOCKS) continue;
      if (HEADING_KEYS.has(k)) out.blocks.push({ tag: "h2", s });
      else if (PARA_KEYS.has(k)) out.blocks.push({ tag: "p", s });
    } else {
      harvest(v, out, depth + 1);
    }
  }
}

const digits = (v) => Number(String(v ?? "").replace(/[^\d]/g, "")) || 0;
const lines = (v) =>
  String(v ?? "")
    .split("/")
    .map((t) => t.trim())
    .filter(Boolean);

/** FAQ as a definition list — the same questions the page shows in its accordion. */
function faqHtml(faq) {
  const items = (faq?.items ?? []).filter((i) => i?.q && i?.a);
  if (!items.length) return "";
  return (
    `<section><h2>${text(faq.headline || "자주 묻는 질문")}</h2><dl>` +
    items.map((i) => `<dt>${text(i.q)}</dt><dd>${text(i.a)}</dd>`).join("") +
    `</dl></section>`
  );
}

function faqLd(faq) {
  const items = (faq?.items ?? []).filter((i) => i?.q && i?.a);
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

/**
 * Route-specific copy the generic harvest misses: the FAQ, a service's intro
 * and price table, the package breakdowns, the portfolio's category mix.
 * Everything here is the page's own CMS data — nothing is written fresh.
 * Returns extra body HTML, standalone JSON-LD blocks, and fields to merge
 * into the page's main JSON-LD.
 */
function extrasFor(pathname, page, blob, extra, url) {
  const out = { html: "", ld: [], merge: {} };

  if (pathname === "/") {
    out.html = faqHtml(blob.faq);
    const ld = faqLd(blob.faq);
    if (ld) out.ld.push(ld);
  } else if (pathname === "/contact") {
    // Same FAQ the contact page renders; the FAQPage markup stays on home only
    // so one set of questions is not claimed by two URLs.
    out.html = faqHtml((extra?.home || defaults.home)?.faq);
  } else if (page.type === "Service") {
    const item = page.source;
    const shared = blob?.shared || defaults.serviceDetail?.shared || {};
    const sym = shared.currencySymbol || "₩";
    const unit = shared.priceUnit || "";
    const plans = (item.pricing ?? []).filter((pl) => pl?.name);
    out.html =
      (item.introTitle ? `<h2>${text(item.introTitle)}</h2>` : "") +
      (item.introText ? `<p>${text(item.introText)}</p>` : "") +
      (plans.length
        ? `<section><h2>${text(item.title)} ${text(shared.pricingHeadline || "가격 안내")}</h2><table><tbody>` +
          plans
            .map(
              (pl) =>
                `<tr><th scope="row">${text(pl.name)}</th>` +
                `<td>${text(sym)}${text(pl.price)} ${text(unit)}${pl.vat ? ` (${text(pl.vat)})` : ""}</td>` +
                `<td>${text((pl.features ?? []).flatMap((f) => lines(f.value)).join(", "))}</td></tr>`
            )
            .join("") +
          `</tbody></table></section>`
        : "");
    const offers = plans
      .filter((pl) => digits(pl.price) > 0)
      .map((pl) => ({
        "@type": "Offer",
        name: pl.name,
        price: digits(pl.price),
        priceCurrency: "KRW",
        url,
        description:
          (pl.features ?? []).flatMap((f) => lines(f.value)).join(", ") || undefined,
      }));
    out.merge = {
      serviceType: item.title,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "대한민국" },
      ...(offers.length ? { offers } : {}),
    };
  } else if (pathname === "/pricing") {
    const staffLabel = blob.videoSection?.staffLabel || "참여 인원:";
    const periodLabel = blob.videoSection?.periodLabel || "제작 기간:";
    out.html = [blob.videoSection, blob.shortformSection]
      .filter((sec) => sec?.packages?.length)
      .map(
        (sec) =>
          `<section><h2>${text(sec.title)}</h2>` +
          sec.packages
            .map(
              (pk) =>
                `<h3>${text(pk.title)}</h3>` +
                `<p>${text(staffLabel)} ${text(pk.staff)} · ${text(periodLabel)} ${text(pk.period)}</p>` +
                `<ul>${(pk.features ?? []).map((f) => `<li>${text(f.value)}</li>`).join("")}</ul>`
            )
            .join("") +
          `</section>`
      )
      .join("");
  } else if (pathname === "/portfolio") {
    const items = blob.projects?.items ?? [];
    const counts = new Map();
    for (const it of items) if (it?.category) counts.set(it.category, (counts.get(it.category) || 0) + 1);
    if (counts.size) {
      out.html =
        `<ul>` +
        [...counts].map(([c, n]) => `<li>${text(c)} ${n}건</li>`).join("") +
        `</ul>`;
    }
  }
  return out;
}

/** Resolve the per-route SEO copy + prerender body for a path. */
function pageFor(pathname, content) {
  const svc = /^\/service\/([^/]+)$/.exec(pathname);
  if (svc) {
    const items = (content || defaults.serviceDetail)?.services?.items ?? [];
    const item = items.find((i) => i.id === svc[1]);
    if (!item) return null;
    return {
      name: item.title,
      type: "Service",
      title: item.title,
      description: (item.desc || item.subtitle || "").slice(0, 200),
      source: item,
      blob: content || defaults.serviceDetail,
      breadcrumb: [{ name: "서비스 소개", path: "/service" }],
    };
  }

  const route = ROUTES[pathname];
  if (!route) return null;
  const blob = content || defaults[route.key] || {};
  // Routes carrying their own seo (the legal pages) have no CMS copy to
  // harvest, so the prerender is just their heading plus the shared NAP.
  const seo = route.seo || blob.seo || defaults[route.key]?.seo || {};
  return {
    name: route.name,
    type: route.type,
    title: seo.title || route.name,
    description: seo.description || "",
    // Pricing renders its packages itself (extrasFor), so only the hero is
    // harvested — otherwise every package title would appear twice.
    source: route.seo ? {} : pathname === "/pricing" ? { hero: blob.hero } : blob,
    blob,
    breadcrumb: [],
  };
}

/**
 * Returns the HTML for a static route, or null when the route is not ours or
 * the built template is unavailable (so the caller falls through to the SPA).
 */
export function renderStaticPage(pathname, { content, updatedAt, global: globalContent, extra } = {}) {
  let html = template();
  if (!html) return null;

  const page = pageFor(pathname, content);
  if (!page) return null;

  const isHome = pathname === "/";
  const url = `${SITE_URL}${pathname}`;
  const fullTitle = isHome
    ? `${SITE_NAME} | ${page.title}`
    : `${page.title} | ${SITE_NAME}`;
  const desc = page.description.slice(0, 200);
  const image = `${SITE_URL}/og-image.png`;
  const modified = updatedAt
    ? new Date(updatedAt).toISOString()
    : SITE_PUBLISHED;

  const replacements = [
    [/<title>[\s\S]*?<\/title>/, `<title>${text(fullTitle)}</title>`],
    [
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${attr(desc)}" />`,
    ],
    [
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${attr(url)}" />`,
    ],
    [
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${attr(url)}" />`,
    ],
    [
      /<meta property="og:title" content="[^"]*" \/>/,
      `<meta property="og:title" content="${attr(fullTitle)}" />`,
    ],
    [
      /<meta property="og:description" content="[^"]*" \/>/,
      `<meta property="og:description" content="${attr(desc)}" />`,
    ],
    [
      /<meta name="twitter:title" content="[^"]*" \/>/,
      `<meta name="twitter:title" content="${attr(fullTitle)}" />`,
    ],
    [
      /<meta name="twitter:description" content="[^"]*" \/>/,
      `<meta name="twitter:description" content="${attr(desc)}" />`,
    ],
  ];
  for (const [re, val] of replacements) html = html.replace(re, val);

  // Publish/modify dates — Korean SEO crawlers look for these as OG meta as
  // well as in JSON-LD, so emit both.
  const dateMeta =
    `    <meta property="article:published_time" content="${attr(SITE_PUBLISHED)}" />\n` +
    `    <meta property="article:modified_time" content="${attr(modified)}" />\n`;

  const ld = {
    "@context": "https://schema.org",
    "@type": page.type,
    name: fullTitle,
    headline: page.title,
    description: desc || undefined,
    url,
    inLanguage: "ko-KR",
    datePublished: SITE_PUBLISHED,
    dateModified: modified,
    image: [image],
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/favicon.png` },
    },
  };

  const extras = extrasFor(pathname, page, page.blob || {}, extra, url);
  Object.assign(ld, extras.merge);

  const crumbs = [
    { name: "홈", path: "/" },
    ...page.breadcrumb,
    ...(isHome ? [] : [{ name: page.name, path: pathname }]),
  ];
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === "/" ? "" : c.path}` || SITE_URL,
    })),
  };

  html = html.replace(
    "</head>",
    dateMeta +
      `    <script type="application/ld+json">${jsonForScript(ld)}</script>\n` +
      `    <script type="application/ld+json">${jsonForScript(breadcrumbLd)}</script>\n` +
      extras.ld
        .map((x) => `    <script type="application/ld+json">${jsonForScript(x)}</script>\n`)
        .join("") +
      "  </head>"
  );

  // Pre-fill #root so non-JS crawlers see real copy. React replaces this on
  // mount, exactly like the /column/:slug renderer does.
  const out = { blocks: [], images: [] };
  harvest(page.source, out);
  // Every page should carry at least one image in the markup — several of the
  // copy-only pages have none of their own, so fall back to the OG image.
  if (!out.images.length) out.images.push({ src: "/og-image.png", alt: page.title });

  // Name/address/phone, repeated on every page exactly as the real footer
  // renders it. Local-search crawlers score NAP consistency off the page text,
  // so the prerender has to carry it too or the pages read as NAP-less.
  const f = (globalContent || defaults.global)?.footer || {};
  const nap =
    `<address>` +
    [f.businessName, f.address, f.phone, f.email]
      .filter(Boolean)
      .map((v) => `<span>${text(v)}</span>`)
      .join("") +
    (f.channels ?? [])
      .map(
        (c) =>
          `<a href="${attr(c.url)}" rel="noopener noreferrer">${text(
            c.name
          )}</a>`
      )
      .join("") +
    `</address>`;

  const body =
    `<article>` +
    `<h1>${text(page.title)}</h1>` +
    (desc ? `<p>${text(desc)}</p>` : "") +
    out.blocks
      .map((b) => `<${b.tag}>${text(b.s)}</${b.tag}>`)
      .join("") +
    extras.html +
    // Lazy so these never compete with the real hero for bandwidth — crawlers
    // read the markup, browsers throw the whole subtree away on mount anyway.
    out.images
      .map(
        (im) =>
          `<img src="${attr(im.src)}" alt="${attr(
            im.alt || page.title
          )}" loading="lazy" decoding="async" width="320" height="180" />`
      )
      .join("") +
    `<nav>` +
    Object.entries(ROUTES)
      .filter(([, r]) => r.nav)
      .map(([p, r]) => `<a href="${attr(p)}">${text(r.name)}</a>`)
      .join("") +
    `<a href="/policy">이용약관</a><a href="/privacy">개인정보처리방침</a>` +
    `</nav>` +
    nap +
    `</article>`;

  // Take the prerender out of the layout entirely. Painting it and then having
  // React replace it a full bundle-load later shifted the page hard (CLS went
  // 0 -> 0.73 when this shipped visible). Clipped instead of display:none so
  // the text stays in the accessibility/extraction path for non-JS crawlers.
  const hidden =
    "position:absolute;width:1px;height:1px;margin:-1px;padding:0;" +
    "overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0";

  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><div style="${hidden}">${body}</div></div>`
  );
  return html;
}
