import { ToolDoc } from "@/components/layout/ToolDoc";
import { MyIpClient } from "@/components/tools/clients/CalendarAndIp";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "What is my IP address",
  description:
    "See your public IPv4/IPv6, coarse location, ISP, and timezone using a third-party lookup. Nothing is stored on Dev Helper.",
  path: "/tools/my-ip",
});

export default function Page() {
  return (
    <ToolDoc
      title="What's my IP address"
      description="Client-side fetch to ipwho.is for approximate geolocation (same general idea as other “my IP” pages)."
    >
      <MyIpClient />
    </ToolDoc>
  );
}
