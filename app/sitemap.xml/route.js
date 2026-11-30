export const dynamic = "force-dynamic";

async function fetchStories(prefix, token) {
  const stories = [];
  let page = 1;
  let batch;

  do {
    const params = new URLSearchParams({
      version: "published",
      token,
      starts_with: prefix,
      per_page: "100",
      page: String(page),
    });
    const response = await fetch(`https://api.storyblok.com/v2/cdn/stories?${params}`, {
      next: { revalidate: 60 },
    });
    if (!response.ok) throw new Error(`Storyblok sitemap fetch failed for ${prefix}: ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.stories)) throw new Error(`Invalid Storyblok sitemap response for ${prefix}`);
    batch = data.stories;
    stories.push(...batch);
    page += 1;
  } while (batch.length === 100);

  return stories;
}

function escapeXml(value) {
  return value.replace(/[<>&"']/g, (character) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    '"': "&quot;",
    "'": "&apos;",
  })[character]);
}

export async function GET(request) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  if (host === "experiences.galinibeach.com") {
    return new Response("No sitemap for the testing domain", { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  const token = process.env.STORYBLOK_API_TOKEN || process.env.NEXT_PUBLIC_STORYBLOK_API_TOKEN;
  const siteUrl = process.env.SITE_URL;
  if (!token || !siteUrl) {
    console.error("SITE_URL and a published Storyblok token are required for the sitemap");
    return new Response("Sitemap is not configured", { status: 503, headers: { "Cache-Control": "no-store" } });
  }

  try {
    const base = new URL(siteUrl);
    if (!["http:", "https:"].includes(base.protocol) || base.pathname !== "/" || base.search || base.hash || base.username || base.password) {
      throw new Error("SITE_URL must be an HTTP(S) origin without a path");
    }

    const [countries, currentExperiences, legacyExperiences] = await Promise.all([
      fetchStories("country/", token),
      fetchStories("experiences/", token),
      fetchStories("experience/", token),
    ]);
    const entries = new Map([
      ["/home", null],
      ["/destinations/greece", null],
      ["/destinations/greece/crete", null],
    ]);

    for (const story of countries) {
      if (story.slug && !story.is_startpage && !["greece", "thailand"].includes(story.slug)) entries.set(`/country/${encodeURIComponent(story.slug)}`, story.published_at);
    }
    for (const story of [...currentExperiences, ...legacyExperiences]) {
      if (story.slug && story.content?.component === "experience" && !story.is_startpage) {
        entries.set(`/experiences/${encodeURIComponent(story.slug)}`, story.published_at);
      }
    }

    const urls = [...entries].map(([path, publishedAt]) => {
      const date = publishedAt ? new Date(publishedAt) : null;
      const lastmod = date && !Number.isNaN(date.getTime()) ? `<lastmod>${date.toISOString().slice(0, 10)}</lastmod>` : "";
      return `<url><loc>${escapeXml(new URL(path, base).href)}</loc>${lastmod}</url>`;
    }).join("\n");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

    return new Response(xml, {
      headers: { "Content-Type": "application/xml", "Cache-Control": "public, s-maxage=60" },
    });
  } catch (error) {
    console.error("Unable to generate Storyblok sitemap:", error);
    return new Response("Sitemap unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
