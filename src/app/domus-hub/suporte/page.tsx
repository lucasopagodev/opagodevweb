import type { Metadata } from "next";
import { domusHub as app } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Suporte | Domus Hub",
  description: "Fale com o desenvolvedor do Domus Hub e encontre orientações sobre o aplicativo e sua assinatura.",
  alternates: { canonical: "https://opagodev.com/domus-hub/suporte" },
};

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-3xl pt-10 sm:pt-14">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Como podemos ajudar?</h1>
      <p className="mt-5 leading-8 text-slate-600">Para pedir ajuda com o Domus Hub, envie um e-mail para <a href={`mailto:${app.supportEmail}?subject=Suporte%20Domus%20Hub`} className="break-words font-semibold text-sky-800 underline underline-offset-4">{app.supportEmail}</a>.</p>
      <p className="mt-4 leading-8 text-slate-600">Informe o modelo do aparelho, a versão do iOS ou iPadOS, a versão do app e o que aconteceu. Evite enviar senhas, dados bancários ou informações pessoais desnecessárias. Se anexar uma captura de tela, oculte valores e dados sensíveis.</p>
      <section aria-label="Perguntas frequentes">
        <h2 className="mt-8 text-xl font-semibold text-slate-900">Onde posso baixar o app?</h2>
        <p className="mt-4 leading-8 text-slate-600">O Domus Hub está disponível para iPhone e iPad com iOS ou iPadOS 17.6 ou posterior. <a href={app.appStoreUrl!} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-800 underline underline-offset-4">Abrir na App Store ↗</a></p>
        <h2 className="mt-8 text-xl font-semibold text-slate-900">Posso organizar a casa com outra pessoa?</h2>
        <p className="mt-4 leading-8 text-slate-600">Sim. Cada pessoa usa sua própria conta e pode participar de uma casa compartilhada. Assim, os membros acompanham as informações do mesmo ambiente.</p>
        <h2 className="mt-8 text-xl font-semibold text-slate-900">O aplicativo exige assinatura?</h2>
        <p className="mt-4 leading-8 text-slate-600">Sim. O acesso ao Domus Hub requer assinatura mensal ou anual. Novos assinantes elegíveis podem testar gratuitamente por sete dias. Confira as condições apresentadas na App Store antes de confirmar.</p>
        <h2 className="mt-8 text-xl font-semibold text-slate-900">Como gerencio ou cancelo a assinatura?</h2>
        <p className="mt-4 leading-8 text-slate-600">No iPhone ou iPad, abra Ajustes, toque na sua Conta Apple e acesse Assinaturas. Selecione o Domus Hub para consultar as opções disponíveis. A renovação é automática; para evitá-la, cancele com pelo menos 24 horas de antecedência do fim do período atual.</p>
      </section>
    </main>
  );
}
