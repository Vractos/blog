import type { Metadata } from "next";
import { socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who I am and what this blog is about.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-[-0.04em]">About</h1>
      <div className="prose mt-10">
        <p>
          Hi, I’m Paulo Vinicius. This is my personal blog, where I write about
          coding, startups, and life.
        </p>
        <p>
          The best way to reach me is by{" "}
          <a href={socials.find(s => s.label === "Email")!.href}>email</a>, or
          on <a href="https://x.com/echovinr">X</a>.
        </p>
      </div>
    </>
  );
}
