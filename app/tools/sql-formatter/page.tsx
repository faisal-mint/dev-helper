import { ToolDoc } from "@/components/layout/ToolDoc";
import { SqlFormatterClient } from "@/components/tools/clients/FormatEncode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "SQL formatter",
  description: "Pretty-print SQL with sql-formatter.",
  path: "/tools/sql-formatter",
});

export default function Page() {
  return (
    <ToolDoc title="SQL formatter" description="Uses sql-formatter’s SQL dialect rules.">
      <SqlFormatterClient />
    </ToolDoc>
  );
}
