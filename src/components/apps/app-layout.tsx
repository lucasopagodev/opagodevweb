import Image from "next/image";
import Link from "next/link";
import type { App } from "@/lib/apps";

export default function AppLayout({ app, children }: { app: App; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl py-12 sm:py-16">
      <Link href="/apps" className="text-sm text-slate-500 hover:text-teal-800">← Todos os apps</Link>
      <nav aria-label={app.name} className="mt-6 flex flex-wrap items-center justify-between gap-5 border-b border-slate-200 pb-6">
        <Link href={`/${app.slug}`} className="flex items-center gap-3 font-semibold text-slate-900">
          <Image src={app.icon} width={44} height={44} alt="" className="rounded-xl" />{app.name}
        </Link>
        <div className="flex gap-5 text-sm text-slate-600">
          <Link href={`/${app.slug}/suporte`} className="hover:underline">Suporte</Link>
          <Link href={`/${app.slug}/privacidade`} className="hover:underline">Privacidade</Link>
        </div>
      </nav>
      {children}
      <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500">
        <span>{app.name} · por Opagodev</span>
        <a href={`mailto:${app.supportEmail}`} className="break-all hover:underline">{app.supportEmail}</a>
      </div>
    </div>
  );
}
