import type { Metadata } from "next";
import { SidebarNav } from "@/components/layout/SidebarNav";
import { rootMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = rootMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="dh-shell">{children}</div>
        <SidebarNav />
      </body>
    </html>
  );
}
