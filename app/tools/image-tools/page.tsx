import { ToolDoc } from "@/components/layout/ToolDoc";
import { ImageToolsClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Image resize & PNG export",
  description: "Load an image in the browser, scale by percentage, download PNG.",
  path: "/tools/image-tools",
});

export default function Page() {
  return (
    <ToolDoc title="Image tools" description="No upload to a server—canvas runs locally.">
      <ImageToolsClient />
    </ToolDoc>
  );
}
