import type { Metadata } from "next";
import AppLayout from "@/components/apps/app-layout";
import { opagoPrompter as app } from "@/lib/apps";

export const metadata: Metadata = {
  icons: { icon: app.icon, apple: app.icon },
};

export default function PrompterLayout({ children }: { children: React.ReactNode }) {
  return <AppLayout app={app}>{children}</AppLayout>;
}
