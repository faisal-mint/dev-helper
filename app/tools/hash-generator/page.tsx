import { ToolDoc } from "@/components/layout/ToolDoc";
import { HashGeneratorClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Hash generator (SHA)",
  description: "SHA-256, SHA-384, and SHA-512 digests via Web Crypto.",
  path: "/tools/hash-generator",
});

export default function Page() {
  return (
    <ToolDoc title="Hash generator" description="Hex-encoded digests for arbitrary text.">
      <HashGeneratorClient />
    </ToolDoc>
  );
}
