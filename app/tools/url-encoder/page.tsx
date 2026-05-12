import { ToolDoc } from "@/components/layout/ToolDoc";
import { UrlEncoderClient } from "@/components/tools/clients/FormatEncode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "URL encoder / decoder",
  description: "Encode or decode URI components with encodeURIComponent / decodeURIComponent.",
  path: "/tools/url-encoder",
});

export default function Page() {
  return (
    <ToolDoc title="URL encoder" description="Switch between encode and decode modes for query-safe strings.">
      <UrlEncoderClient />
    </ToolDoc>
  );
}
