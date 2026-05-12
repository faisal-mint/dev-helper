import { ToolDoc } from "@/components/layout/ToolDoc";
import { MarkdownPreviewClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Markdown preview",
  description: "Live Markdown preview with react-markdown.",
  path: "/tools/markdown-preview",
});

export default function Page() {
  return (
    <ToolDoc title="Markdown preview" description="Side-by-side editor and rendered output.">
      <MarkdownPreviewClient />
    </ToolDoc>
  );
}
