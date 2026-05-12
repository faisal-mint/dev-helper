import { ToolDoc } from "@/components/layout/ToolDoc";
import { JsonFormatterClient } from "@/components/tools/clients/FormatEncode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "JSON formatter & validator",
  description: "Prettify or minify JSON in your browser with instant syntax feedback.",
  path: "/tools/json-formatter",
});

export default function Page() {
  return (
    <ToolDoc title="JSON formatter" description="Parse, prettify, and minify JSON payloads.">
      <JsonFormatterClient />
    </ToolDoc>
  );
}
