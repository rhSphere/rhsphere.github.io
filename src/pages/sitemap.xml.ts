import type { APIRoute } from "astro";
import { siteConfig } from "../config/site";
import { getVisibleNotes } from "../utils/notes";

export const GET: APIRoute = async () => {
  const notes = await getVisibleNotes();
  const pages = [
    "/",
    "/notes/",
    "/lab/time-grid/",
    ...notes.map((n) => `/notes/${n.id}/`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${siteConfig.siteUrl}${p}</loc></url>`).join("\n")}
</urlset>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
