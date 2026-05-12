import { ToolDoc } from "@/components/layout/ToolDoc";
import { RegexTesterClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Regex tester",
  description: "Run JavaScript RegExp against sample text and list matches.",
  path: "/tools/regex-tester",
});

export default function Page() {
  return (
    <ToolDoc title="Regex tester" description="Interpretation follows your browser’s RegExp engine.">
      <RegexTesterClient />
    </ToolDoc>
  );
}
