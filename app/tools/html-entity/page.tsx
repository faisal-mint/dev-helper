import { ToolDoc } from "@/components/layout/ToolDoc";
import { HtmlEntityClient } from "@/components/tools/clients/FormatEncode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "HTML entity encoder",
  description: "Encode or decode basic XML/HTML entities.",
  path: "/tools/html-entity",
});

export default function Page() {
  return (
    <ToolDoc title="HTML entities" description="Covers &lt; &gt; &quot; &apos; and &amp;.">
      <HtmlEntityClient />
    </ToolDoc>
  );
}
