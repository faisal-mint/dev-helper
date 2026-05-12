import { ToolDoc } from "@/components/layout/ToolDoc";
import { CaseConverterClient } from "@/components/tools/clients/FormatEncode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Case converter",
  description: "UPPER, lower, Title, camelCase, snake_case helpers.",
  path: "/tools/case-converter",
});

export default function Page() {
  return (
    <ToolDoc title="Case converter" description="One textarea, multiple transforms.">
      <CaseConverterClient />
    </ToolDoc>
  );
}
