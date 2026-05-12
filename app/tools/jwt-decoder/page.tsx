import { ToolDoc } from "@/components/layout/ToolDoc";
import { JwtDecoderClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "JWT decoder",
  description: "Inspect JWT header and payload JSON. Does not verify signatures.",
  path: "/tools/jwt-decoder",
});

export default function Page() {
  return (
    <ToolDoc title="JWT decoder" description="Decode only—never substitutes for server-side verification.">
      <JwtDecoderClient />
    </ToolDoc>
  );
}
