import { formatExperienceRange } from "@/lib/dates";
import type { Experience } from "@/content/experience";

export function ExperienceTimeline({
  items,
}: {
  items: Experience[];
}) {
  return (
    <div className="flex flex-col gap-6">
      {items.map((item, index) => (
        <article
          key={`${item.company}-${item.start}`}
          className={`flex flex-col gap-1.5 border-l-2 pl-4 ${
            index === 0 ? "border-primary" : "border-border"
          }`}
        >
          <p className="text-[13px] leading-4 text-muted-foreground">
            {formatExperienceRange({ start: item.start, end: item.end })} ·
            PLACEHOLDER
          </p>
          <h3 className="text-[17px] font-semibold leading-[22px] text-foreground">
            {item.role} · {item.company}
          </h3>
          <p className="text-[15px] leading-6 text-muted-foreground">{item.blurb}</p>
        </article>
      ))}
    </div>
  );
}
