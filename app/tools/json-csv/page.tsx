import { ToolDoc } from "@/components/layout/ToolDoc";
import { JsonCsvClient } from "@/components/tools/clients/FormatEncode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "JSON to CSV",
  description: "Flatten an array of objects to RFC-style CSV rows.",
  path: "/tools/json-csv",
});

export default function Page() {
  return (
    <ToolDoc title="JSON → CSV" description="Header row from union of keys; escaping for quotes and commas.">
      <JsonCsvClient />
    </ToolDoc>
  );
}
