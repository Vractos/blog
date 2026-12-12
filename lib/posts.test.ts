import { describe, expect, it } from "vitest";
import { sortPosts, type PostMeta } from "@/lib/posts";
import { buildRssXml } from "@/lib/feed";
import { formatPostDate, formatExperienceRange } from "@/lib/dates";

function post(partial: Partial<PostMeta> & Pick<PostMeta, "slug" | "title">): PostMeta {
  return {
    description: "dek",
    pubDatetime: new Date("2025-01-01T12:00:00.000Z"),
    draft: false,
    tags: [],
    ...partial,
  };
}

describe("sortPosts", () => {
  it("orders newest first and skips drafts by default", () => {
    const sorted = sortPosts({
      posts: [
        post({
          slug: "old",
          title: "Old",
          pubDatetime: new Date("2024-01-01T12:00:00.000Z"),
        }),
        post({
          slug: "draft",
          title: "Draft",
          pubDatetime: new Date("2025-06-01T12:00:00.000Z"),
          draft: true,
        }),
        post({
          slug: "new",
          title: "New",
          pubDatetime: new Date("2025-04-03T12:00:00.000Z"),
        }),
      ],
    });

    expect(sorted.map((item) => item.slug)).toEqual(["new", "old"]);
  });

  it("can include drafts when asked", () => {
    const sorted = sortPosts({
      includeDrafts: true,
      posts: [
        post({
          slug: "live",
          title: "Live",
          pubDatetime: new Date("2025-01-01T12:00:00.000Z"),
        }),
        post({
          slug: "draft",
          title: "Draft",
          pubDatetime: new Date("2025-02-01T12:00:00.000Z"),
          draft: true,
        }),
      ],
    });

    expect(sorted.map((item) => item.slug)).toEqual(["draft", "live"]);
  });
});

describe("buildRssXml", () => {
  it("includes titles, links, and escaped descriptions", () => {
    const xml = buildRssXml({
      posts: [
        post({
          slug: "hello",
          title: "Hello & Welcome",
          description: "A <dek> with quotes \"here\"",
          pubDatetime: new Date("2025-04-03T23:00:00.000Z"),
        }),
      ],
    });

    expect(xml).toContain("<title>Hello &amp; Welcome</title>");
    expect(xml).toContain("<link>https://viniciusr.com/posts/hello</link>");
    expect(xml).toContain(
      "<description>A &lt;dek&gt; with quotes &quot;here&quot;</description>",
    );
    expect(xml).toContain("<guid isPermaLink=\"true\">https://viniciusr.com/posts/hello</guid>");
  });
});

describe("date formatting", () => {
  it("formats post dates as day month year", () => {
    expect(formatPostDate(new Date("2025-04-03T23:00:00.000Z"))).toBe(
      "03 Apr 2025",
    );
  });

  it("formats experience ranges with Present", () => {
    expect(formatExperienceRange({ start: "2024", end: null })).toBe(
      "2024 – Present",
    );
    expect(formatExperienceRange({ start: "2022", end: "2024" })).toBe(
      "2022 – 2024",
    );
  });
});
