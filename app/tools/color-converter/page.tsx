import { ToolDoc } from "@/components/layout/ToolDoc";
import { ColorConverterClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Color converter",
  description: "Hex picker with RGB and HSL readouts.",
  path: "/tools/color-converter",
});

export default function Page() {
  return (
    <ToolDoc title="Color converter" description="Convert between hex, RGB, and HSL.">
      <ColorConverterClient />
    </ToolDoc>
  );
}
