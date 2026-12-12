import { CodeCopyEnhancer } from "@/components/CodeCopyEnhancer";

export function Prose({ html }: { html: string }) {
  return (
    <div className="prose">
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <CodeCopyEnhancer />
    </div>
  );
}
