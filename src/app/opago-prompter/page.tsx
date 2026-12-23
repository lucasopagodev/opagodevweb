import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlignLeft, Gauge, PictureInPicture2 } from "lucide-react";
import { opagoPrompter as app } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Opago Prompter — Leia no seu ritmo | Opagodev",
  description: "Transforme seu roteiro em um teleprompter no iPhone. Ajuste o texto, escolha o ritmo e ensaie com uma janela flutuante do iOS.",
  alternates: { canonical: "https://opagodev.com/opago-prompter" },
  openGraph: {
    title: "Opago Prompter — Leia no seu ritmo",
    description: app.description,
    url: "https://opagodev.com/opago-prompter",
    images: [{ url: `https://opagodev.com${app.icon}`, width: 1024, height: 1024, alt: app.name }],
    locale: "pt_BR",
    type: "website",
  },
};

const features = [
  { icon: AlignLeft, title: "Do rascunho ao ensaio", text: "Escreva ou cole o texto. Confira a duração estimada e ajuste fonte, contraste e margens na prévia." },
  { icon: Gauge, title: "Escolha o ritmo", text: "Defina uma velocidade ou deixe a leitura em português do Brasil guiar a rolagem em aparelhos compatíveis." },
  { icon: PictureInPicture2, title: "Leve o texto com você", text: "Abra o roteiro em uma janela flutuante do iOS. Para gravar um vídeo, use um app de câmera separado." },
];

export default function PrompterPage() {
  return (
    <main>
      <section className="mt-8 grid items-center gap-8 rounded-3xl bg-cyan-50 p-7 sm:p-12 md:grid-cols-[1fr_220px]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-800">Um roteiro. Seu ritmo.</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">Leia no seu ritmo.</h1>
          <p className="mt-5 max-w-xl leading-8 text-slate-600">Transforme seu roteiro em um teleprompter no iPhone. Ensaie a abertura, ajuste o texto e retome qualquer parágrafo sem voltar ao começo.</p>
          <div className="mt-7">
            {app.appStoreUrl ? <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800">Baixar na App Store</a> : <span className="inline-flex rounded-full border border-teal-800/20 bg-white px-4 py-2 text-sm font-semibold text-teal-800">Em breve na App Store</span>}
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-500">{app.compatibility}</p>
        </div>
        <Image src={app.icon} alt="Ícone do Opago Prompter: roteiro com janela flutuante em tons de azul" width={220} height={220} priority className="row-start-1 w-32 rounded-[28px] shadow-lg shadow-cyan-900/10 md:col-start-2 md:w-full md:rounded-[44px]" />
      </section>
      <section aria-label="Recursos" className="mt-12 grid gap-8 md:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => <article key={title}>
          <Icon size={24} className="mb-4 text-teal-700" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
        </article>)}
      </section>
      <aside className="mt-12 rounded-2xl border border-slate-200 p-6 text-sm leading-7 text-slate-600">
        <p>O modo de voz exige iOS 26 ou posterior e suporte local ao português do Brasil.</p>
        <Link href="/opago-prompter/suporte" className="mt-3 inline-block font-semibold text-teal-800 underline underline-offset-4">Como preparar o primeiro roteiro →</Link>
      </aside>
    </main>
  );
}
