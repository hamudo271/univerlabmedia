// Load .env before anything reads process.env (Railway injects real env
// vars in production; this is for local dev). Must stay the first import.
import "dotenv/config";

import express from "express";
import compression from "compression";
import helmet from "helmet";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { runMigrations, seedDefaultsIfMissing, pool, dbAvailable } from "./db.js";
import authRoutes from "./routes/auth.js";
import contentRoutes from "./routes/content.js";
import uploadRoutes from "./routes/uploads.js";
import contactRoutes from "./routes/contact.js";
import postRoutes from "./routes/posts.js";
import adminPostRoutes from "./routes/adminPosts.js";
import adminStatsRoutes from "./routes/adminStats.js";
import adminInquiryRoutes from "./routes/adminInquiries.js";
import adminAnalyticsRoutes from "./routes/adminAnalytics.js";
import trackRoutes, { pruneOldVisits } from "./routes/track.js";
import { errorHandler, apiNotFound } from "./middleware/errorHandler.js";
import { UPLOAD_DIR } from "./lib/uploads.js";
import { toPost } from "./lib/posts.js";
import { renderColumnPost } from "./lib/renderColumnPost.js";
import {
  renderStaticPage,
  contentKeyForPath,
  extraKeysForPath,
} from "./lib/renderStaticPage.js";
import { defaults } from "../shared/content-defaults.js";
import { mergeContent } from "./lib/mergeContent.js";

const SITE_URL = "https://univerlabmedia.co.kr";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// --- Global middleware -----------------------------------------------------
app.set("trust proxy", 1);
app.use(
  helmet({
    contentSecurityPolicy: false, // Vite bundle inlines modules; managed per-asset
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(compression());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

// --- SEO: one canonical host -----------------------------------------------
// www served the same pages as the apex; send it over permanently.
const WWW_HOST = `www.${new URL(SITE_URL).host}`;
app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  if (req.hostname !== WWW_HOST) return next();
  return res.redirect(301, SITE_URL + req.originalUrl);
});

// --- SEO: legacy URL redirects (preserve search rankings on domain switch) -
// The previous WordPress site used different slugs + trailing slashes. Map
// them to the new React routes with 301s so accumulated SEO carries over.
const LEGACY_REDIRECTS = {
  "/portpolio": "/portfolio", // old portfolio slug (typo preserved from WP)
  "/service-2": "/pricing", // old "가격 안내" pointed at /service-2
  "/about": "/company",
  "/work": "/portfolio",
};
app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const p = req.path;
  // Skip API, uploads, and any file request (has an extension).
  if (p.startsWith("/api/") || p.startsWith("/uploads/") || p.includes(".")) {
    return next();
  }
  // Normalise trailing slash (except root): /company/ -> /company
  const noSlash = p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  const target = LEGACY_REDIRECTS[noSlash] || (noSlash !== p ? noSlash : null);
  if (target) {
    const qs = req.url.slice(p.length); // preserve query string
    return res.redirect(301, target + qs);
  }
  next();
});

// --- Uploaded images (public) ---------------------------------------------
app.use(
  "/uploads",
  express.static(UPLOAD_DIR, {
    fallthrough: true,
    maxAge: "30d",
    immutable: true,
  })
);

// --- API -------------------------------------------------------------------
app.use("/api/auth", authRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/admin/posts", adminPostRoutes);
app.use("/api/admin/stats", adminStatsRoutes);
app.use("/api/admin/inquiries", adminInquiryRoutes);
app.use("/api/admin/analytics", adminAnalyticsRoutes);
app.use("/api/v", trackRoutes);

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api", apiNotFound);

// --- SEO: server-injected meta for blog posts ------------------------------
// Give /column/:slug real <title>/OG/JSON-LD + body so link scrapers and
// non-JS crawlers see the post. Falls through to the plain SPA shell when the
// post is missing/unpublished or no DB is attached.
app.get("/column/:slug", async (req, res, next) => {
  try {
    if (!dbAvailable()) return next();
    const { rows } = await pool.query(
      "SELECT * FROM posts WHERE slug = $1 AND status = 'PUBLISHED'",
      [req.params.slug]
    );
    if (!rows[0]) {
      // The DB answered and there is no such published post. (When the DB is
      // unavailable we return above without this, so real posts never 404.)
      res.locals.notFound = true;
      return next();
    }
    const html = renderColumnPost(toPost(rows[0]));
    if (!html) return next();
    res.set("Cache-Control", "public, max-age=300");
    return res.type("html").send(html);
  } catch (err) {
    return next(err);
  }
});

// --- SEO: dynamic sitemap.xml (static routes + service pages + posts) ------
app.get("/sitemap.xml", async (_req, res, next) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const urls = [
      { path: "/", changefreq: "weekly", priority: "1.0" },
      { path: "/company", changefreq: "monthly", priority: "0.8" },
      { path: "/service", changefreq: "monthly", priority: "0.9" },
      { path: "/portfolio", changefreq: "weekly", priority: "0.8" },
      { path: "/pricing", changefreq: "monthly", priority: "0.9" },
      { path: "/column", changefreq: "weekly", priority: "0.7" },
      { path: "/contact", changefreq: "monthly", priority: "0.8" },
      { path: "/policy", changefreq: "yearly", priority: "0.3" },
      { path: "/privacy", changefreq: "yearly", priority: "0.3" },
    ].map((r) => ({ ...r, lastmod: today }));

    for (const svc of defaults.serviceDetail?.services?.items ?? []) {
      urls.push({
        path: `/service/${svc.id}`,
        changefreq: "monthly",
        priority: "0.8",
        lastmod: today,
      });
    }

    if (dbAvailable()) {
      const { rows } = await pool.query(
        `SELECT slug, updated_at, published_at FROM posts
          WHERE status = 'PUBLISHED'
          ORDER BY published_at DESC NULLS LAST`
      );
      for (const p of rows) {
        urls.push({
          path: `/column/${encodeURIComponent(p.slug)}`,
          changefreq: "monthly",
          priority: "0.7",
          lastmod: new Date(p.updated_at || p.published_at || Date.now())
            .toISOString()
            .slice(0, 10),
        });
      }
    }

    const body = urls
      .map(
        (r) =>
          `  <url>\n    <loc>${SITE_URL}${r.path}</loc>\n    <lastmod>${r.lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
      )
      .join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
    res.set("Cache-Control", "public, max-age=3600");
    return res.type("application/xml").send(xml);
  } catch (err) {
    return next(err);
  }
});

// --- SEO: RSS 2.0 feed of published column posts ---------------------------
// Naver Search Advisor / Google can subscribe to this to pick up new posts
// faster. Only PUBLISHED posts appear; an empty <channel> is valid when none.
const xmlEscape = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

app.get("/rss.xml", async (_req, res, next) => {
  try {
    let items = [];
    if (dbAvailable()) {
      const { rows } = await pool.query(
        `SELECT title, slug, excerpt, category, published_at, updated_at
           FROM posts
          WHERE status = 'PUBLISHED'
          ORDER BY published_at DESC NULLS LAST
          LIMIT 50`
      );
      items = rows.map((p) => {
        const link = `${SITE_URL}/column/${encodeURIComponent(p.slug)}`;
        const date = new Date(p.published_at || p.updated_at || Date.now());
        return (
          `    <item>\n` +
          `      <title>${xmlEscape(p.title)}</title>\n` +
          `      <link>${link}</link>\n` +
          `      <guid isPermaLink="true">${link}</guid>\n` +
          (p.category ? `      <category>${xmlEscape(p.category)}</category>\n` : "") +
          `      <pubDate>${date.toUTCString()}</pubDate>\n` +
          `      <description>${xmlEscape(p.excerpt)}</description>\n` +
          `    </item>`
        );
      });
    }

    const lastBuild = new Date().toUTCString();
    const xml =
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n` +
      `  <channel>\n` +
      `    <title>유니버랩 미디어 칼럼</title>\n` +
      `    <link>${SITE_URL}/column</link>\n` +
      `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n` +
      `    <description>영상 기획·촬영·편집·마케팅 인사이트를 전하는 유니버랩 미디어 칼럼</description>\n` +
      `    <language>ko</language>\n` +
      `    <lastBuildDate>${lastBuild}</lastBuildDate>\n` +
      (items.length ? items.join("\n") + "\n" : "") +
      `  </channel>\n` +
      `</rss>\n`;
    res.set("Cache-Control", "public, max-age=3600");
    return res.type("application/rss+xml").send(xml);
  } catch (err) {
    return next(err);
  }
});

// --- SEO: server-injected meta + copy for the static marketing pages -------
// The built shell carries one hard-coded title/description and a canonical
// pointing at `/`, so crawlers that don't run JS saw every route as an empty
// duplicate of the homepage. Rewrite the shell per route; fall through to the
// plain SPA for anything this doesn't own (assets, /admin, unknown paths).
app.get(/^(?!\/api\/|\/uploads\/).*/, async (req, res, next) => {
  try {
    const key = contentKeyForPath(req.path);
    if (!key) return next();

    let content = null;
    let updatedAt = null;
    let globalContent = null;
    const extraKeys = extraKeysForPath(req.path);
    const extra = {};
    if (dbAvailable()) {
      // `global` carries the footer NAP the prerender repeats on every page.
      const { rows } = await pool.query(
        "SELECT key, value, updated_at FROM content_entries WHERE key = ANY($1)",
        [[key, "global", ...extraKeys]]
      );
      for (const row of rows) {
        if (row.key === "global") {
          globalContent = mergeContent(defaults.global, row.value);
        }
        if (extraKeys.includes(row.key)) {
          extra[row.key] = mergeContent(defaults[row.key], row.value);
        }
        if (row.key === key) {
          content = mergeContent(defaults[key], row.value);
          updatedAt = row.updated_at;
        }
      }
    }

    const html = renderStaticPage(req.path, { content, updatedAt, global: globalContent, extra });
    if (!html) return next();
    res.set("Cache-Control", "public, max-age=300");
    return res.type("html").send(html);
  } catch (err) {
    return next(err);
  }
});

// --- Static SPA ------------------------------------------------------------
app.use(
  express.static(DIST, {
    index: false, // SPA fallback below handles index.html
    maxAge: "7d",
  })
);

// SPA fallback: send index.html for any non-API route so React Router handles it.
// Every real page was either rendered above or is listed here; anything else
// keeps the same shell (React shows its not-found screen) but answers 404 so
// search engines do not index it as a page.
app.get(/^(?!\/api\/|\/uploads\/).*/, (req, res) => {
  const p = req.path;
  const isAdmin = p === "/admin" || p.startsWith("/admin/");
  // Unknown /service/:id falls through the renderer above, so only the static
  // routes, admin and existing columns count as pages here.
  const isColumn = /^\/column\/[^/]+$/.test(p) && !res.locals.notFound;
  const isStaticRoute = contentKeyForPath(p) && !p.startsWith("/service/");
  if (!isAdmin && !isColumn && !isStaticRoute) {
    res.status(404).set("X-Robots-Tag", "noindex");
  }
  res.sendFile(path.join(DIST, "index.html"));
});

// --- Error handler (last) --------------------------------------------------
app.use(errorHandler);

// --- Boot ------------------------------------------------------------------
(async () => {
  try {
    await runMigrations();
    await seedDefaultsIfMissing();
    await pruneOldVisits();
    setInterval(pruneOldVisits, 24 * 60 * 60 * 1000).unref();
  } catch (err) {
    console.error("[db] migration/seed failed:", err);
    // Keep serving the SPA even if DB is down; admin APIs will 503.
  }

  app.listen(PORT, () => {
    console.log(`[server] listening on :${PORT}`);
    console.log(`[server] serving dist from ${DIST}`);
    console.log(`[server] uploads dir ${UPLOAD_DIR}`);
  });
})();
