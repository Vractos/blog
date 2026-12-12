import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProjectRow } from "@/components/ProjectRow";
import { getProjects } from "@/content/projects";
import { SHOW_PROJECTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Fun things I made or like — sites, repos, and experiments.",
};

export default function ProjectsPage() {
  if (!SHOW_PROJECTS) {
    redirect("/");
  }

  const projects = getProjects();

  return (
    <>
      <section className="flex flex-col gap-3 pb-10 pt-6">
        <p className="text-xs font-medium tracking-wide text-primary uppercase">
          Projects
        </p>
        <h1 className="text-[40px] font-bold tracking-tight leading-12 text-foreground">
          Fun things I made or like.
        </h1>
        <p className="max-w-[540px] text-[17px] leading-7 text-muted-foreground">
          Links to sites, repos, and experiments — nothing fancy.
        </p>
      </section>

      <div>
        {projects.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
