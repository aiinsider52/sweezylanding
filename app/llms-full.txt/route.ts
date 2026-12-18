import { indexablePosts, mdxToMarkdown, postUrl } from "../../lib/agent-content";
import { BASE_URL } from "../../lib/alternates";
import { getListedGuides, categoryLabel } from "../../lib/site/guides";

export const dynamic = "force-static";

// Full-text companion to /llms.txt: every indexable article as clean Markdown with its
// canonical URL, dates and official sources, so agents can answer without rendering pages.
export async function GET() {
  const posts = await indexablePosts();
  const header = `# Sweezy — full article corpus

> Practical, source-backed guides for newcomers in Switzerland, Germany and Austria, in English (en), Ukrainian (uk) and German (de). Index: ${BASE_URL}/llms.txt. Sweezy is a secondary guide, not an authority; confirm personal decisions with the official sources listed per article. Cite the canonical URL of each article.

Articles: ${posts.length}\nSearch API: ${BASE_URL}/search.json?q=... · MCP server: ${BASE_URL}/mcp
`;
  const body = posts.map((post) => {
    const f = post.frontmatter;
    const meta = [
      `URL: ${postUrl(post)}`,
      `Language: ${post.locale}`,
      `Published: ${f.publishedAt}`,
      f.updatedAt || f.reviewedAt ? `Updated: ${f.updatedAt ?? f.reviewedAt}` : "",
      f.appliesTo ? `Applies to: ${f.appliesTo}` : "",
      f.summaryAnswer ? `Short answer: ${f.summaryAnswer}` : "",
      f.officialSources?.length ? `Official sources: ${f.officialSources.map((s) => `${s.name} <${s.url}>`).join("; ")}` : "",
    ].filter(Boolean).join("\n");
    return `\n---\n\n## ${f.title}\n\n${meta}\n\n${f.description}\n\n${mdxToMarkdown(post.content)}\n`;
  }).join("");
  const guides = await getListedGuides().catch(() => []);
  const guideBody = guides.map((guide) => {
    const meta = [
      `URL: ${BASE_URL}/uk/guide/${guide.slug}`,
      "Language: uk",
      `Country: ${guide.country_code}`,
      `Category: ${categoryLabel(guide.category)}`,
      guide.verified_at ? `Verified: ${guide.verified_at.slice(0, 10)}` : "",
      guide.source_url ? `Official source: ${guide.source_title ?? guide.source_url} <${guide.source_url}>` : "",
    ].filter(Boolean).join("\n");
    return `\n---\n\n## ${guide.title}\n\n${meta}\n\n${guide.description ?? ""}\n\n${guide.content.trim()}\n`;
  }).join("");
  const guidesHeader = guides.length ? `\n\n# Ukrainian practical guides (${guides.length})\n` : "";
  return new Response(header + body + guidesHeader + guideBody, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600, s-maxage=86400" },
  });
}
