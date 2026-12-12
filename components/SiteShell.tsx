import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[var(--container-prose)] flex-col px-4 pt-8 pb-16 sm:px-8">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
