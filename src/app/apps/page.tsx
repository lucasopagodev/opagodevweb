import type { Metadata } from "next";
import Apps from "@/components/apps";

export const metadata: Metadata = {
  title: "Apps | Opagodev",
  description: "Conheça os apps do Opagodev para iPhone. Apresentação, suporte e privacidade em um só lugar.",
  alternates: { canonical: "https://opagodev.com/apps" },
};

export default function AppsPage() {
  return <main className="py-16 sm:py-24"><Apps heading="h1" /></main>;
}
