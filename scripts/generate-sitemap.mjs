import { writeFile } from "node:fs/promises";

const siteUrl = process.env.VITE_SITE_URL?.trim().replace(/\/+$/, "");
if (!siteUrl) {
  console.warn("[sitemap] VITE_SITE_URL is not set; skipping sitemap generation.");
  process.exit(0);
}

let parsed;
try {
  parsed = new URL(siteUrl);
} catch {
  throw new Error("VITE_SITE_URL must be a valid absolute URL, e.g. https://example.com");
}
if (parsed.protocol !== "https:") {
  throw new Error("VITE_SITE_URL must use HTTPS for production.");
}

const urls = ["", "/privacy", "/terms"];
const entries = urls.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join("\n");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
await writeFile("public/sitemap.xml", xml, "utf8");
console.log(`[sitemap] Generated sitemap for ${siteUrl}`);

const robotsPath = "public/robots.txt";
const { readFile } = await import("node:fs/promises");
let robots = await readFile(robotsPath, "utf8");
robots = robots.replace(/^Sitemap:.*\n?/gim, "").trimEnd();
await writeFile(robotsPath, `${robots}\nSitemap: ${siteUrl}/sitemap.xml\n`, "utf8");
