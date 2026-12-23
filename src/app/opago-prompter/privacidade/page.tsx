import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de privacidade | Opago Prompter",
  description: "Saiba como o Opago Prompter armazena roteiros, usa o microfone e permite controlar seus dados no iPhone.",
  alternates: { canonical: "https://opagodev.com/opago-prompter/privacidade" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl pt-10 sm:pt-14">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Política de privacidade</h1>
      <p className="mt-4 leading-8 text-slate-600">O Opago Prompter funciona sem conta. O aplicativo não envia seus roteiros, áudio ou transcrições ao desenvolvedor. Não usa rastreamento publicitário nem serviços de análise de uso de terceiros.</p>
      <p className="mt-4 leading-8 text-slate-600">Última atualização em 17 de dezembro de 2026.</p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Roteiros e preferências</h2>
      <p className="mt-4 leading-8 text-slate-600">O app guarda no iPhone os textos, títulos, datas, posição de leitura e ajustes para abrir seus roteiros novamente. Ao usar Colar, o app lê o texto que você escolheu copiar. Para exibir a janela flutuante, ele pode gerar um vídeo temporário local com o texto e tentar removê-lo ao liberar a sessão.</p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Microfone e reconhecimento de fala</h2>
      <p className="mt-4 leading-8 text-slate-600">Seguir minha leitura usa o microfone com sua autorização para comparar a fala com o roteiro, inclusive enquanto o modo está ativo na janela flutuante. A transcrição é feita no aparelho. O app não salva arquivos de voz nem mantém um histórico das transcrições. O iOS pode baixar o modelo de idioma da Apple. A velocidade fixa dispensa o microfone.</p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Seus controles</h2>
      <p className="mt-4 leading-8 text-slate-600">Você pode retirar a permissão em Ajustes do iPhone, na seção de microfone de Privacidade e Segurança. Exclua roteiros pelo menu de cada item. Apagar o app remove os dados locais do aplicativo. Cópias de segurança do sistema seguem os ajustes da sua conta Apple.</p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Outros aplicativos</h2>
      <p className="mt-4 leading-8 text-slate-600">Se você ativar a abertura por atalho, o app solicita ao Atalhos do iOS a execução do atalho configurado. A gravação de vídeo e áudio pelo app Câmera e o armazenamento em Fotos são gerenciados separadamente pelo iOS.</p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Contato e suporte</h2>
      <p className="mt-4 leading-8 text-slate-600">Se você escrever para <a className="break-words font-semibold text-teal-800 underline underline-offset-4" href="mailto:lucasdev.rodrigues@hotmail.com">lucasdev.rodrigues@hotmail.com</a>, o responsável pelo Opago Prompter usará seu endereço e o conteúdo enviado para responder à solicitação. O provedor de e-mail processa a correspondência. As mensagens são mantidas pelo tempo necessário para atender ao pedido ou cumprir obrigações legais. Use o mesmo endereço para solicitar acesso, correção ou exclusão de mensagens.</p>
    </main>
  );
}
