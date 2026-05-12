import { ToolDoc } from "@/components/layout/ToolDoc";
import { ByteSizeClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Byte size calculator",
  description: "Convert decimal units (1024-based) to raw bytes and human labels.",
  path: "/tools/byte-size",
});

export default function Page() {
  return (
    <ToolDoc title="Byte size" description="KB, MB, GB, TB with binary (1024) scaling.">
      <ByteSizeClient />
    </ToolDoc>
  );
}
