import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { House, Wallet, ShoppingBasket, ChartNoAxesCombined } from "lucide-react";
import { domusHub as app, appleEulaUrl } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Domus Hub — Vida em Ordem | Opagodev",
  description: app.description,
  alternates: { canonical: "https://opagodev.com/domus-hub" },
  openGraph: {
    title: "Domus Hub — Vida em Ordem",
    description: app.description,
    url: "https://opagodev.com/domus-hub",
    images: [{ url: `https://opagodev.com${app.icon}`, width: 512, height: 512, alt: app.name }],
    locale: "pt_BR",
    type: "website",
  },
};

const features = [
  { icon: House, title: "Uma casa, uma organização", text: "Convide quem mora com você e acompanhem o mesmo ambiente, cada pessoa com sua própria conta." },
  { icon: Wallet, title: "Finanças com clareza", text: "Registre entradas e saídas, acompanhe o saldo do mês e organize contas recorrentes e valores a pagar." },
  { icon: ShoppingBasket, title: "Compras em dia", text: "Crie listas, marque o que já comprou e acompanhe as atualizações com os membros da casa." },
  { icon: ChartNoAxesCombined, title: "Investimentos à vista", text: "Organize seus registros de investimentos e acompanhe valores, aportes, retiradas e evolução." },
];

const screenshots = [
  { src: "inicio.png", alt: "Domus Hub: visão geral da casa, saldo do mês e status por área" },
  { src: "financas.png", alt: "Finanças do Domus Hub: entradas, saídas e transações do mês" },
  { src: "compras.png", alt: "Lista de compras do Domus Hub com itens pendentes e comprados" },
  { src: "compartilhamento.png", alt: "Domus Hub: organização de casas próprias e compartilhadas" },
];

export default function DomusHubPage() {
  return (
    <main>
      <section className="mt-8 grid items-center gap-8 rounded-3xl bg-sky-50 p-7 sm:p-12 md:grid-cols-[1fr_220px]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-800">Domus Hub · Vida em ordem</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">Sua casa.<br />Melhor juntos.</h1>
          <p className="mt-5 max-w-xl leading-8 text-slate-600">Finanças, compras e investimentos da casa em um só lugar. Mais clareza para cuidar da rotina com quem divide a vida com você.</p>
          <a href={app.appStoreUrl!} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700">Baixar na App Store ↗</a>
          <p className="mt-4 text-xs leading-6 text-slate-500">{app.compatibility}</p>
        </div>
        <Image src={app.icon} alt="Ícone do Domus Hub" width={220} height={220} priority className="row-start-1 w-32 rounded-[28px] shadow-lg shadow-sky-900/10 md:col-start-2 md:w-full md:rounded-[44px]" />
      </section>

      <section aria-label="Recursos" className="mt-12 grid gap-8 sm:grid-cols-2">
        {features.map(({ icon: Icon, title, text }) => (
          <article key={title}>
            <Icon size={24} className="mb-4 text-sky-700" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="screenshots-title" className="mt-14">
        <h2 id="screenshots-title" className="text-2xl font-semibold tracking-tight text-slate-900">Conheça por dentro.</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">Uma visão da casa, das finanças e das compras que vocês organizam juntos.</p>
        <div className="mt-6 grid grid-cols-2 items-start gap-4 md:grid-cols-4">
          {screenshots.map((screenshot) => (
            <Image key={screenshot.src} src={`/apps/domus-hub/${screenshot.src}`} alt={screenshot.alt} width={1206} height={2622} sizes="(max-width: 767px) 45vw, 240px" className="h-auto w-full rounded-2xl border border-slate-200" />
          ))}
        </div>
      </section>

      <aside className="mt-12 rounded-2xl border border-slate-200 p-6 text-sm leading-7 text-slate-600">
        <h2 className="text-lg font-semibold text-slate-900">Domus Hub Premium</h2>
        <p className="mt-3">O acesso requer assinatura mensal ou anual. Novos assinantes elegíveis podem experimentar por sete dias gratuitamente. Após o teste, a cobrança segue o plano escolhido, caso não seja cancelado.</p>
        <p className="mt-3">Confira valores e condições na App Store. Gerencie sua assinatura nos Ajustes da sua Conta Apple.</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-semibold text-sky-800">
          <Link href="/domus-hub/suporte" className="underline underline-offset-4">Precisa de ajuda?</Link>
          <Link href="/domus-hub/privacidade" className="underline underline-offset-4">Privacidade</Link>
          <a href={appleEulaUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Termos de uso ↗</a>
        </div>
      </aside>
    </main>
  );
}
