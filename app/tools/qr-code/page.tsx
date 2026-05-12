import { ToolDoc } from "@/components/layout/ToolDoc";
import { QrCodeClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "QR code generator",
  description: "Render QR codes as PNG data URLs locally.",
  path: "/tools/qr-code",
});

export default function Page() {
  return (
    <ToolDoc title="QR code" description="Powered by the qrcode package.">
      <QrCodeClient />
    </ToolDoc>
  );
}
