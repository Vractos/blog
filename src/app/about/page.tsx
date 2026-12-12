import type { Metadata } from "next";
import { newsreader } from "@/lib/fonts";
import { socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who I am and what this blog is about.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <h1 className="page-title">About</h1>
      <div className={`prose mt-10 ${newsreader.variable}`}>
        <p>
          Hi, I’m Paulo Vinicius. This is my personal blog, where I write about
          coding, startups, and life.
        </p>
        <p>
          The best way to reach me is by <a href={socials.email.href}>email</a>,
          or on <a href={socials.x.href}>X</a>.
        </p>
      </div>
    </>
  );
}
