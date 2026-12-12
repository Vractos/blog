"use client";

import { useEffect } from "react";

export function CodeCopyEnhancer() {
  useEffect(() => {
    const buttons = document.querySelectorAll<HTMLButtonElement>("[data-code-copy]");

    const handlers = Array.from(buttons).map((button) => {
      const onClick = async () => {
        const figure = button.closest("figure");
        const code = figure?.querySelector("pre code");
        const text = code?.textContent ?? "";
        if (!text) {
          return;
        }

        try {
          await navigator.clipboard.writeText(text);
          const previous = button.textContent;
          button.textContent = "Copied";
          window.setTimeout(() => {
            button.textContent = previous;
          }, 1500);
        } catch {
          button.textContent = "Failed";
        }
      };

      button.addEventListener("click", onClick);
      return { button, onClick };
    });

    return () => {
      for (const { button, onClick } of handlers) {
        button.removeEventListener("click", onClick);
      }
    };
  }, []);

  return null;
}
