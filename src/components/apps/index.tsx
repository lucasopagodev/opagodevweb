import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { apps } from "@/lib/apps";

export default function Apps({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const Heading = heading;
  const AppHeading = heading === "h1" ? "h2" : "h3";

  return (
    <section id="apps" aria-labelledby="apps-title" className="mx-auto max-w-7xl scroll-mt-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Feitos por Opagodev</p>
        <Heading id="apps-title" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Apps para o dia a dia.</Heading>
        <p className="mt-3 max-w-xl leading-7 text-slate-600">Ideias que viraram aplicativos para facilitar a vida. Conheça cada app, encontre ajuda e consulte suas informações de privacidade.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {apps.map((app) => (
          <article key={app.slug} className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-5">
              <Image src={app.icon} alt={`Ícone do ${app.name}`} width={88} height={88} className="h-20 w-20 rounded-2xl sm:h-[88px] sm:w-[88px]" />
              <div>
                <p className="text-xs font-semibold text-teal-700">{app.appStoreUrl ? "Na App Store" : "Em breve na App Store"}</p>
                <AppHeading className="mt-2 text-xl font-semibold text-slate-900">{app.name}</AppHeading>
                <p className="mt-1 text-xs leading-5 text-slate-500">{app.compatibility}</p>
              </div>
            </div>
            <p className="mt-6 leading-7 text-slate-600">{app.description}</p>
            <Link href={`/${app.slug}`} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">Conhecer o app <ArrowUpRight size={16} aria-hidden="true" /></Link>
            {app.appStoreUrl && <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer" className="ml-4 inline-block py-3 text-sm font-semibold text-teal-800 underline underline-offset-4">Ver na App Store</a>}
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-5 text-sm text-slate-600">
              <Link href={`/${app.slug}/suporte`} className="hover:underline">Suporte</Link>
              <Link href={`/${app.slug}/privacidade`} className="hover:underline">Privacidade</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
