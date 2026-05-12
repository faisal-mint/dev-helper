import { ToolDoc } from "@/components/layout/ToolDoc";
import { UuidClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "UUID generator",
  description: "Generate cryptographically random UUID v4 values in bulk.",
  path: "/tools/uuid-generator",
});

export default function Page() {
  return (
    <ToolDoc title="UUID generator" description="Uses crypto.randomUUID() where available.">
      <UuidClient />
    </ToolDoc>
  );
}
