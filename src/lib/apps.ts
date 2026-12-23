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
export const opagoPrompter: App = {
  slug: "opago-prompter",
  name: "Opago Prompter",
  description: "Seu roteiro, no seu ritmo. Prepare o texto, ensaie e leve um teleprompter com você no iPhone.",
  icon: "/apps/opago-prompter/icone.png",
  compatibility: "iPhone · iOS 17 ou posterior",
  appStoreUrl: null,
  supportEmail: "lucasdev.rodrigues@hotmail.com",
};

export const domusHub: App = {
  slug: "domus-hub",
  name: "Domus Hub",
  description: "Finanças, compras e investimentos da casa em um só lugar. Compartilhe a organização com quem divide a rotina com você.",
  icon: "/apps/domus-hub/icone.jpg",
  compatibility: "iPhone e iPad · iOS / iPadOS 17.6 ou posterior",
  appStoreUrl: "https://apps.apple.com/br/app/domus-hub-vida-em-ordem/id6759060222",
  supportEmail: "lucasdev.rodrigues@hotmail.com",
};

export const domusHubPrivacyUrl = "https://www.termsfeed.com/live/c4b38b25-a126-4665-9a65-481efcd38b1f";
export const appleEulaUrl = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

export const apps: App[] = [domusHub, opagoPrompter];
