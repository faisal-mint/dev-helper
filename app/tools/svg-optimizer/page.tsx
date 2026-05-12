import { ToolDoc } from "@/components/layout/ToolDoc";
import { SvgOptimizerClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "SVG optimizer",
  description: "Strip XML comments and collapse whitespace in SVG snippets.",
  path: "/tools/svg-optimizer",
});

export default function Page() {
  return (
    <ToolDoc title="SVG optimizer" description="Lightweight cleanup—not a full SVGO pipeline.">
      <SvgOptimizerClient />
    </ToolDoc>
  );
}
