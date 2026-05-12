import { ToolDoc } from "@/components/layout/ToolDoc";
import { DiffClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Text diff",
  description: "Naive line-by-line comparison of two text blobs.",
  path: "/tools/diff",
});

export default function Page() {
  return (
    <ToolDoc title="Text diff" description="Quick visual for paired logs or config snippets.">
      <DiffClient />
    </ToolDoc>
  );
}
