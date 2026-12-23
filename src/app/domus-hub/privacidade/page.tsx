import type { Metadata } from "next";
import { domusHubPrivacyUrl, domusHub as app } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Privacidade | Domus Hub",
  description: "Acesse a política de privacidade do Domus Hub cadastrada na App Store e o contato do desenvolvedor.",
  alternates: { canonical: "https://opagodev.com/domus-hub/privacidade" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl pt-10 sm:pt-14">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Privacidade do Domus Hub</h1>
      <p className="mt-5 leading-8 text-slate-600">Consulte a política completa no endereço cadastrado para o Domus Hub na App Store. O documento está disponível em inglês no TermsFeed.</p>
      <a href={domusHubPrivacyUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800">Ler política de privacidade ↗</a>
      <h2 className="mt-10 text-xl font-semibold text-slate-900">Dúvidas sobre privacidade?</h2>
      <p className="mt-4 leading-8 text-slate-600">Entre em contato pelo e-mail <a href={`mailto:${app.supportEmail}`} className="break-words font-semibold text-sky-800 underline underline-offset-4">{app.supportEmail}</a>.</p>
    </main>
  );
}
