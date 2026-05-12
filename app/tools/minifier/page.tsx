import { ToolDoc } from "@/components/layout/ToolDoc";
import { MinifierClient } from "@/components/tools/clients/FormatEncode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Code minifier & beautifier",
  description: "JSON prettify/miniplus; collapse extra whitespace in plain text.",
  path: "/tools/minifier",
});

export default function Page() {
  return (
    <ToolDoc title="Minify & beautify" description="Opinionated but safe helpers—no eval minification.">
      <MinifierClient />
    </ToolDoc>
  );
}
