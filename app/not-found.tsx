import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col gap-4 py-16">
      <p className="text-xs font-medium tracking-wide text-primary uppercase">
        404
      </p>
      <h1 className="text-[40px] font-bold tracking-tight leading-12 text-foreground">
        Page not found.
      </h1>
      <p className="text-[17px] leading-7 text-muted-foreground">
        That route doesn&apos;t exist. Try the writing index instead.
      </p>
      <Link
        href="/posts"
        className="text-[15px] font-medium text-primary underline decoration-1"
      >
        All writing →
      </Link>
    </section>
  );
}
