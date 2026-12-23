import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Suporte | Opago Prompter",
  description: "Encontre ajuda para criar roteiros, usar o modo de voz e a janela flutuante do Opago Prompter. Fale com o desenvolvedor por e-mail.",
  alternates: { canonical: "https://opagodev.com/opago-prompter/suporte" },
};

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-3xl pt-10 sm:pt-14">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Como podemos ajudar?</h1>
      <p className="mt-4 leading-8 text-slate-600">Para pedir ajuda, escreva para <a className="break-words font-semibold text-teal-800 underline underline-offset-4" href="mailto:lucasdev.rodrigues@hotmail.com">lucasdev.rodrigues@hotmail.com</a>. Informe o modelo do iPhone, a versão do iOS e em qual etapa ocorreu o problema. Evite enviar roteiros, gravações ou dados pessoais desnecessários.</p>
      <section aria-label="Perguntas frequentes">
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Como começo?</h2>
      <p className="mt-4 leading-8 text-slate-600">Toque em Criar roteiro ou em +. Escreva ou cole seu texto e toque em Preparar leitura. Escolha Velocidade fixa e toque em reproduzir para ensaiar.</p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Como retomo uma frase?</h2>
      <p className="mt-4 leading-8 text-slate-600">Em Preparar leitura, toque em Parágrafo inicial e escolha o trecho que deseja repetir.</p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Por que o texto parou de acompanhar minha voz?</h2>
      <p className="mt-4 leading-8 text-slate-600">Confira se Seguir minha leitura está ativo e se o app tem acesso ao microfone nos Ajustes do iPhone. O recurso exige iOS 26 ou posterior, aparelho compatível e modelo de português do Brasil. O primeiro uso pode exigir internet. Retome pelo parágrafo inicial ou use a velocidade fixa se outro app interromper o microfone.</p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">A janela sumiu ou ficou preta. O que faço?</h2>
      <p className="mt-4 leading-8 text-slate-600">Se houver uma seta na borda, toque nela. Se o texto não voltar, feche a janela, volte à prévia e reabra o teleprompter. Se continuar, ensaie na prévia e nos informe qual app estava aberto. Faça uma gravação curta e confira o áudio antes de gravar o vídeo completo.</p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">O app grava meu vídeo?</h2>
      <p className="mt-4 leading-8 text-slate-600">Não. Abra a Câmera separadamente e use os controles dela para iniciar e encerrar a gravação. Para usar a opção de atalho, crie em Atalhos um atalho chamado “OTeleprompter Câmera” com a ação Abrir App e selecione Câmera.</p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Como excluo um roteiro?</h2>
      <p className="mt-4 leading-8 text-slate-600">Em Meus roteiros, abra o menu do roteiro, toque em Excluir e confirme. Guarde uma cópia dos textos importantes antes de apagar o app.</p>
      </section>
    </main>
  );
}
