export type Experience = {
  role: string;
  company: string;
  start: string;
  end: string | null;
  blurb: string;
};

export const experience: Experience[] = [
  {
    role: "Senior Engineer",
    company: "Acme Labs",
    start: "2024",
    end: null,
    blurb:
      "PLACEHOLDER — own product surfaces end-to-end, from schema to shipping.",
  },
  {
    role: "Founding Engineer",
    company: "Northwind",
    start: "2022",
    end: "2024",
    blurb:
      "PLACEHOLDER — early hire; built billing, auth, and the first dashboard customers used daily.",
  },
  {
    role: "Software Engineer",
    company: "Contoso",
    start: "2019",
    end: "2022",
    blurb:
      "PLACEHOLDER — platform team; APIs, observability, and on-call for a growing product.",
  },
];

export function getExperience(): Experience[] {
  return experience;
}
