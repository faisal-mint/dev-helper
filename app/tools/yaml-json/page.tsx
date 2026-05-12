import { ToolDoc } from "@/components/layout/ToolDoc";
import { YamlJsonClient } from "@/components/tools/clients/FormatEncode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "YAML ↔ JSON",
  description: "Parse YAML to JSON and stringify JSON back to YAML.",
  path: "/tools/yaml-json",
});

export default function Page() {
  return (
    <ToolDoc title="YAML & JSON" description="Round-trip with the yaml npm package.">
      <YamlJsonClient />
    </ToolDoc>
  );
}
