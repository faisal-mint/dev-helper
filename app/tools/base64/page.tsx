import { ToolDoc } from "@/components/layout/ToolDoc";
import { Base64Client } from "@/components/tools/clients/FormatEncode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Base64 encoder / decoder",
  description: "Encode or decode UTF-8 text with Base64 in the browser.",
  path: "/tools/base64",
});

export default function Page() {
  return (
    <ToolDoc title="Base64" description="UTF-8–safe Base64 encoding and decoding.">
      <Base64Client />
    </ToolDoc>
  );
}
