import { ToolDoc } from "@/components/layout/ToolDoc";
import { LoremClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Lorem ipsum generator",
  description: "Generate placeholder paragraphs for mockups.",
  path: "/tools/lorem-ipsum",
});

export default function Page() {
  return (
    <ToolDoc title="Lorem ipsum" description="Classic filler text in configurable paragraph counts.">
      <LoremClient />
    </ToolDoc>
  );
}
