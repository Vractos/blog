import type { Metadata } from "next";
import Link from "next/link";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { FindMeOn } from "@/components/SocialIcons";
import { getExperience } from "@/content/experience";
import { SHOW_PROJECTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Paulo Vinicius — engineer and indie hacker.",
};

export default function AboutPage() {
  const items = getExperience();

  return (
    <>
      <section className="flex flex-col gap-4 pb-7">
        <p className="text-xs font-medium tracking-wide text-primary uppercase">
          About
        </p>
        <h1 className="text-[40px] font-bold tracking-tight leading-12 text-foreground">
          Hi, I&apos;m Paulo.
        </h1>
      </section>

      <section className="flex flex-col gap-5">
        <p className="text-[17px] leading-7 text-foreground">
          I&apos;m an engineer and indie hacker. I care about shipping real
          products, understanding the systems underneath them, and writing
          clearly about what the work actually feels like.
        </p>
        <p className="text-[17px] leading-7 text-foreground">
          This site is a working notebook more than a résumé — notes on coding,
          startups, and the judgment calls that don&apos;t fit in a pull
          request.
        </p>
        <p className="text-[17px] leading-7 text-foreground">
          Away from the keyboard I like long walks, cooking for people, and
          reading things that aren&apos;t docs.
        </p>
        <FindMeOn />
      </section>

      <section className="flex flex-col gap-6 pt-12 pb-2">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight leading-[30px] text-foreground">
            Experience
          </h2>
          <a
            href="/cv/paulo-vinicius.pdf"
            download
            className="text-sm font-medium leading-[18px] text-primary"
          >
            Download CV (PDF) ↗
          </a>
        </div>
        <ExperienceTimeline items={items} />
      </section>

      {SHOW_PROJECTS ? (
        <section className="flex flex-col gap-2 pt-10 pb-2">
          <h2 className="text-2xl font-bold tracking-tight leading-[30px] text-foreground">
            Stuff I made for fun
          </h2>
          <p className="text-[15px] leading-6 text-muted-foreground">
            A casual list of side projects and experiments — not a portfolio.
          </p>
          <Link
            href="/projects"
            className="text-sm font-medium leading-[18px] text-primary"
          >
            See projects →
          </Link>
        </section>
      ) : null}
    </>
  );
}
