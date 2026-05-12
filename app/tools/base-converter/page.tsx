import { ToolDoc } from "@/components/layout/ToolDoc";
import { BaseConverterClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Number base converter",
  description: "Convert integers between bases 2–36 using BigInt (no precision loss for large values).",
  path: "/tools/base-converter",
});

export default function Page() {
  return (
    <ToolDoc title="Base converter" description="Arbitrary-base integer strings, case-insensitive digits.">
      <BaseConverterClient />
    </ToolDoc>
  );
}
