import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import type { Root as HastRoot, Element as HastElement } from "hast";

function isCaptionWorthyAlt(alt: string): boolean {
  const trimmed = alt.trim();
  if (!trimmed) {
    return false;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return false;
  }
  return true;
}

function rehypeCenteredImages() {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: HastElement, index, parent) => {
      if (node.tagName !== "img" || !parent || typeof index !== "number") {
        return;
      }

      if (parent.type !== "element" || parent.tagName === "figure") {
        return;
      }

      const alt =
        typeof node.properties?.alt === "string" ? node.properties.alt : "";
      const figure: HastElement = {
        type: "element",
        tagName: "figure",
        properties: { className: ["post-figure"] },
        children: [
          node,
          ...(isCaptionWorthyAlt(alt)
            ? [
                {
                  type: "element" as const,
                  tagName: "figcaption",
                  properties: {},
                  children: [{ type: "text" as const, value: alt }],
                },
              ]
            : []),
        ],
      };

      parent.children[index] = figure;
    });

    // Lift figures out of wrapping <p> tags (invalid HTML).
    visit(tree, "element", (node: HastElement, index, parent) => {
      if (
        node.tagName !== "p" ||
        !parent ||
        typeof index !== "number" ||
        parent.type !== "element"
      ) {
        return;
      }

      if (
        node.children.length === 1 &&
        node.children[0]?.type === "element" &&
        node.children[0].tagName === "figure"
      ) {
        parent.children[index] = node.children[0];
      }
    });
  };
}

function rehypeCodeCopyChrome() {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: HastElement) => {
      if (node.tagName !== "figure") {
        return;
      }

      const isPrettyCode =
        node.properties?.["data-rehype-pretty-code-figure"] !== undefined;
      if (!isPrettyCode) {
        return;
      }

      const pre = node.children.find(
        (child): child is HastElement =>
          child.type === "element" && child.tagName === "pre",
      );
      if (!pre) {
        return;
      }

      const figcaption = node.children.find(
        (child): child is HastElement =>
          child.type === "element" && child.tagName === "figcaption",
      );

      const filenameText =
        figcaption?.children
          .map((child) => ("value" in child ? String(child.value) : ""))
          .join("")
          .trim() || "";

      const header: HastElement = {
        type: "element",
        tagName: "div",
        properties: { className: ["code-header"] },
        children: [
          {
            type: "element",
            tagName: "span",
            properties: { className: ["code-filename"] },
            children: filenameText
              ? [{ type: "text", value: filenameText }]
              : [],
          },
          {
            type: "element",
            tagName: "button",
            properties: {
              type: "button",
              className: ["code-copy"],
              "data-code-copy": "",
              "aria-label": "Copy code",
            },
            children: [{ type: "text", value: "Copy" }],
          },
        ],
      };

      node.children = [header, pre];
    });
  };
}

export async function markdownToHtml(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypePrettyCode, {
      theme: "one-dark-pro",
      keepBackground: true,
      defaultLang: "txt",
    })
    .use(rehypeCenteredImages)
    .use(rehypeCodeCopyChrome)
    .use(rehypeStringify)
    .process(markdown);

  return String(file);
}
