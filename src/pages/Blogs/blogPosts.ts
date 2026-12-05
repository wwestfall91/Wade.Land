// Shared parsing + discovery logic for blog posts stored as markdown files
// in src/content/blog. Adding a new post is just dropping a new .md file in
// that directory — no code changes required.

const postModules = import.meta.glob("/src/content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  body: string;
}

function slugFromPath(path: string): string {
  const fileName = path.split("/").pop() ?? path;
  return fileName.replace(/\.md$/, "");
}

function parseFrontmatter(raw: string): { frontmatter: string; body: string } {
  const frontmatterMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!frontmatterMatch) {
    return { frontmatter: "", body: raw };
  }
  return {
    frontmatter: frontmatterMatch[1],
    body: raw.slice(frontmatterMatch[0].length),
  };
}

function parseTags(frontmatter: string): string[] {
  const tagsMatch = frontmatter.match(/tags:\s*\n((?:\s*-\s*.+\n?)+)/);
  if (!tagsMatch) {
    return [];
  }
  return tagsMatch[1]
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("-"))
    .map((line) => line.replace(/^-\s*/, "").trim())
    .filter(Boolean);
}

function deriveTitle(body: string, fallback: string): string {
  const headingMatch = body.match(/^#\s+(.+)$/m);
  return headingMatch ? headingMatch[1].trim() : fallback;
}

function deriveExcerpt(body: string): string {
  const withoutHeading = body.replace(/^#\s+.+$/m, "").trim();
  const firstParagraph = withoutHeading.split(/\r?\n\s*\r?\n/)[0] ?? "";
  return firstParagraph.trim();
}

export function getAllPosts(): BlogPost[] {
  return Object.entries(postModules)
    .map(([path, raw]) => {
      const slug = slugFromPath(path);
      const { frontmatter, body } = parseFrontmatter(raw);
      const title = deriveTitle(body, slug);
      const excerpt = deriveExcerpt(body);
      const tags = parseTags(frontmatter);
      return { slug, title, excerpt, tags, body: body.trim() };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
