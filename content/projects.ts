export type Project = {
  slug: string;
  title: string;
  note: string;
  url: string;
  repo?: string;
  image?: string;
  order?: number;
};

export const projects: Project[] = [
  {
    slug: "ledger-sync",
    title: "Ledger Sync",
    note: "PLACEHOLDER — a bank reconciliation toy I keep poking at.",
    url: "https://example.com/ledger-sync",
    order: 1,
  },
  {
    slug: "dispatch-agent",
    title: "Dispatch Agent",
    note: "PLACEHOLDER — email triage into Todoist for my own inbox.",
    url: "https://github.com/vractos",
    repo: "https://github.com/vractos",
    order: 2,
  },
  {
    slug: "field-notes",
    title: "Field Notes",
    note: "PLACEHOLDER — offline Markdown notes I actually use.",
    url: "https://example.com/field-notes",
    order: 3,
  },
];

export function getProjects(): Project[] {
  return [...projects].sort(
    (a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER),
  );
}
