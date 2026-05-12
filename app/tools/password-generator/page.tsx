import { ToolDoc } from "@/components/layout/ToolDoc";
import { PasswordGeneratorClient } from "@/components/tools/clients/DevAdvanced";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Password generator",
  description: "Random passwords from crypto.getRandomValues.",
  path: "/tools/password-generator",
});

export default function Page() {
  return (
    <ToolDoc title="Password generator" description="Mixed alphanumeric + symbol alphabet.">
      <PasswordGeneratorClient />
    </ToolDoc>
  );
}
