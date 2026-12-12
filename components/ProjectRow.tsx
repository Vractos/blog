import type { Project } from "@/content/projects";

function projectAction(project: Project): { href: string; label: string } {
  if (project.repo && (!project.url || project.url === project.repo)) {
    return { href: project.repo, label: "Repo ↗" };
  }
  return { href: project.url, label: "Visit ↗" };
}

export function ProjectRow({ project }: { project: Project }) {
  const action = projectAction(project);

  return (
    <article className="flex flex-col gap-1.5 border-t border-border py-7">
      <div className="flex items-baseline justify-between gap-4">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-lg font-semibold tracking-[-0.01em] leading-6 text-foreground underline decoration-1 underline-offset-[3px]"
        >
          {project.title}
        </a>
        <a
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-sm font-medium leading-[18px] text-primary"
        >
          {action.label}
        </a>
      </div>
      <p className="text-[15px] leading-[22px] text-muted-foreground">{project.note}</p>
    </article>
  );
}
