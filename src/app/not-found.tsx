import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
        This page doesn’t exist.
      </h1>
      <p className="mt-4 text-muted-foreground">
        It may have moved, or the link may be wrong.{" "}
        <Link href="/posts" className="text-foreground ink-link">
          See all posts
        </Link>
        .
      </p>
    </>
  );
}
