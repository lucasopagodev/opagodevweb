export interface App {
  slug: string;
  name: string;
  description: string;
  icon: string;
  compatibility: string;
  appStoreUrl: string | null;
  supportEmail: string;
}

// Adicione novos apps aqui. Preencha appStoreUrl quando a página da loja estiver disponível.
export const apps: App[] = [
  {
    slug: "opago-prompter",
    name: "Opago Prompter",
    description: "Seu roteiro, no seu ritmo. Prepare o texto, ensaie e leve um teleprompter com você no iPhone.",
    icon: "/apps/opago-prompter/icone.png",
    compatibility: "iPhone · iOS 17 ou posterior",
    appStoreUrl: null,
    supportEmail: "lucasdev.rodrigues@hotmail.com",
  },
];

export const opagoPrompter = apps[0];
