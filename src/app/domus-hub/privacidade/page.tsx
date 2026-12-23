import type { Metadata } from "next";
import { domusHubPrivacyUrl, domusHub as app } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Política de privacidade | Domus Hub",
  description: "Política de privacidade do Domus Hub em português: coleta, uso, compartilhamento, retenção e exclusão de dados pessoais e contato.",
  alternates: { canonical: domusHubPrivacyUrl },
};

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="text-xl font-semibold text-slate-900">{title}</h2>
      <div className="mt-4 space-y-4 leading-8 text-slate-600">{children}</div>
    </section>
  );
}

// Tradução da política do titular, preservando a data e as condições do original:
// https://www.termsfeed.com/live/c4b38b25-a126-4665-9a65-481efcd38b1f
export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl pt-10 sm:pt-14">
      <article>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Política de privacidade do Domus Hub</h1>
        <p className="mt-4 text-sm leading-7 text-slate-500">Última atualização do conteúdo: <time dateTime="2026-01-26">26 de janeiro de 2026</time>.</p>
        <p className="mt-5 leading-8 text-slate-600">Esta Política de Privacidade descreve nossas políticas e procedimentos sobre a coleta, o uso e a divulgação das suas informações quando você utiliza o Serviço, além de informar seus direitos de privacidade e como a lei protege você.</p>
        <p className="mt-4 leading-8 text-slate-600">Utilizamos seus Dados Pessoais para fornecer e melhorar o Serviço. Ao utilizar o Serviço, você concorda com a coleta e o uso de informações de acordo com esta Política de Privacidade. Esta política foi criada com a ajuda do Gerador de Política de Privacidade do TermsFeed.</p>

        <Section id="definicoes" title="Interpretação e definições">
          <h3 className="font-semibold text-slate-900">Interpretação</h3>
          <p>As palavras com iniciais maiúsculas têm os significados definidos a seguir. As definições têm o mesmo significado no singular e no plural.</p>
          <h3 className="font-semibold text-slate-900">Definições</h3>
          <p>Para os fins desta Política de Privacidade:</p>
          <dl className="space-y-4">
            <div><dt className="font-semibold text-slate-900">Conta</dt><dd>Uma conta exclusiva criada para você acessar nosso Serviço ou partes dele.</dd></div>
            <div><dt className="font-semibold text-slate-900">Afiliada</dt><dd>Uma entidade que controla, é controlada por ou está sob controle comum com uma parte. Controle significa a titularidade de 50% ou mais das ações, participações ou outros títulos com direito a voto para eleger administradores ou outra autoridade de gestão.</dd></div>
            <div><dt className="font-semibold text-slate-900">Aplicativo</dt><dd>O Domus Hub, programa de software fornecido pela Empresa.</dd></div>
            <div><dt className="font-semibold text-slate-900">Empresa</dt><dd>O Domus Hub, também referido nesta política como “nós”, “nosso” ou “nossa”.</dd></div>
            <div><dt className="font-semibold text-slate-900">País</dt><dd>Brasil.</dd></div>
            <div><dt className="font-semibold text-slate-900">Dispositivo</dt><dd>Qualquer dispositivo que possa acessar o Serviço, como um computador, celular ou tablet.</dd></div>
            <div><dt className="font-semibold text-slate-900">Dados Pessoais ou Informações Pessoais</dt><dd>Qualquer informação relacionada a uma pessoa identificada ou identificável. Utilizamos os dois termos de forma intercambiável, salvo quando a lei empregar um termo específico.</dd></div>
            <div><dt className="font-semibold text-slate-900">Serviço</dt><dd>O Aplicativo.</dd></div>
            <div><dt className="font-semibold text-slate-900">Prestador de Serviços</dt><dd>Qualquer pessoa física ou jurídica que processe dados em nome da Empresa. Inclui empresas ou pessoas contratadas para facilitar o Serviço, fornecê-lo em nosso nome, executar atividades relacionadas a ele ou auxiliar na análise de como é utilizado.</dd></div>
            <div><dt className="font-semibold text-slate-900">Dados de Uso</dt><dd>Dados coletados automaticamente, gerados pelo uso do Serviço ou pela própria infraestrutura do Serviço, como a duração de uma visita a uma página.</dd></div>
            <div><dt className="font-semibold text-slate-900">Você</dt><dd>A pessoa que acessa ou utiliza o Serviço, ou a empresa ou outra entidade em nome da qual essa pessoa acessa ou utiliza o Serviço, conforme aplicável.</dd></div>
          </dl>
        </Section>

        <Section id="coleta" title="Coleta e uso dos seus Dados Pessoais">
          <h3 className="font-semibold text-slate-900">Tipos de dados coletados</h3>
          <h4 className="font-semibold text-slate-900">Dados Pessoais</h4>
          <p>Durante o uso do Serviço, podemos solicitar determinadas informações de identificação pessoal que possam ser utilizadas para entrar em contato com você ou identificá-lo. Essas informações podem incluir, entre outras, seu endereço de e-mail.</p>
          <h4 className="font-semibold text-slate-900">Dados de Uso</h4>
          <p>Os Dados de Uso são coletados automaticamente durante o uso do Serviço.</p>
          <p>Eles podem incluir informações como o endereço de Protocolo de Internet (IP) do seu Dispositivo, tipo e versão do navegador, páginas do Serviço visitadas, data e horário da visita, tempo gasto nessas páginas, identificadores exclusivos de dispositivos e outros dados de diagnóstico.</p>
          <p>Ao acessar o Serviço por um dispositivo móvel, podemos coletar automaticamente informações como o tipo de dispositivo móvel, seu identificador exclusivo, endereço IP, sistema operacional, tipo de navegador móvel, identificadores exclusivos de dispositivos e outros dados de diagnóstico.</p>
          <p>Também podemos coletar informações enviadas pelo seu navegador sempre que você visita o Serviço ou o acessa por um dispositivo móvel.</p>
        </Section>

        <Section id="finalidades" title="Uso dos seus Dados Pessoais">
          <p>A Empresa pode utilizar Dados Pessoais para as seguintes finalidades:</p>
          <ul className="list-disc space-y-3 pl-6">
            <li><strong>Fornecer e manter o Serviço:</strong> inclusive monitorar sua utilização.</li>
            <li><strong>Gerenciar sua Conta:</strong> administrar seu cadastro como usuário. Os Dados Pessoais fornecidos podem permitir o acesso a funcionalidades disponíveis a usuários cadastrados.</li>
            <li><strong>Executar um contrato:</strong> desenvolver, cumprir e executar contratos de compra de produtos, itens ou serviços adquiridos por você, ou outros contratos celebrados conosco por meio do Serviço.</li>
            <li><strong>Entrar em contato com você:</strong> por e-mail, telefone, SMS ou outras formas equivalentes de comunicação eletrônica, como notificações de um aplicativo móvel sobre atualizações ou informações relativas às funcionalidades, produtos ou serviços contratados, incluindo atualizações de segurança, quando necessário ou razoável para sua implementação.</li>
            <li><strong>Enviar novidades e ofertas:</strong> fornecer notícias, ofertas especiais e informações gerais sobre outros produtos, serviços e eventos semelhantes aos que você já adquiriu ou sobre os quais consultou, salvo se optar por não receber essas informações.</li>
            <li><strong>Gerenciar suas solicitações:</strong> atender e administrar os pedidos que você nos encaminhar.</li>
            <li><strong>Realizar operações empresariais:</strong> avaliar ou conduzir fusões, alienações, reestruturações, reorganizações, dissoluções ou outras vendas ou transferências de parte ou de todos os nossos ativos, em continuidade operacional ou em processos de falência, liquidação ou similares, nos quais os Dados Pessoais dos usuários estejam entre os ativos transferidos.</li>
            <li><strong>Outras finalidades:</strong> analisar dados, identificar tendências de uso, avaliar a eficácia de campanhas promocionais e avaliar e melhorar o Serviço, produtos, serviços, marketing e sua experiência.</li>
          </ul>
        </Section>

        <Section id="compartilhamento" title="Compartilhamento dos seus Dados Pessoais">
          <p>Podemos compartilhar suas informações pessoais nas seguintes situações:</p>
          <ul className="list-disc space-y-3 pl-6">
            <li><strong>Com Prestadores de Serviços:</strong> para monitorar e analisar o uso do Serviço e entrar em contato com você.</li>
            <li><strong>Em operações empresariais:</strong> em conexão com, ou durante negociações de, fusão, venda de ativos, financiamento ou aquisição de parte ou da totalidade dos nossos negócios por outra empresa.</li>
            <li><strong>Com Afiliadas:</strong> exigindo que respeitem esta Política de Privacidade. Isso inclui nossa controladora e quaisquer subsidiárias, parceiros de empreendimentos conjuntos ou outras empresas que controlemos ou estejam sob controle comum conosco.</li>
            <li><strong>Com parceiros comerciais:</strong> para oferecer determinados produtos, serviços ou promoções.</li>
            <li><strong>Com outros usuários:</strong> se o Serviço oferecer áreas públicas, as informações compartilhadas ou as interações nessas áreas poderão ser vistas por todos os usuários e distribuídas publicamente fora do Serviço.</li>
            <li><strong>Com seu consentimento:</strong> para qualquer outra finalidade para a qual você autorize a divulgação.</li>
          </ul>
        </Section>

        <Section id="retencao" title="Retenção dos seus Dados Pessoais">
          <p>A Empresa manterá seus Dados Pessoais somente pelo tempo necessário às finalidades descritas nesta política. Reteremos e utilizaremos esses dados na medida necessária para cumprir obrigações legais, como a manutenção de dados exigida pela legislação aplicável, resolver disputas e fazer cumprir nossos contratos e políticas.</p>
          <p>Sempre que possível, aplicamos prazos menores de retenção ou reduzimos a possibilidade de identificação por meio da exclusão, agregação ou anonimização de dados. Salvo indicação em contrário, os prazos abaixo são máximos, de “até”, e podemos excluir ou anonimizar os dados antes, quando deixarem de ser necessários à finalidade pertinente. Os prazos variam conforme a categoria de dados, a finalidade e as obrigações legais:</p>
          <ul className="list-disc space-y-3 pl-6">
            <li><strong>Informações de Conta:</strong> mantidas durante a relação da sua conta e por até 24 meses após seu encerramento, para tratar questões posteriores ou resolver disputas.</li>
            <li><strong>Chamados e correspondências de suporte:</strong> por até 24 meses após o encerramento do chamado, para resolver consultas posteriores, acompanhar a qualidade do serviço e nos defender de possíveis demandas legais.</li>
            <li><strong>Transcrições de conversas de atendimento:</strong> por até 24 meses, para garantia da qualidade e treinamento da equipe.</li>
            <li><strong>Estatísticas de uso do Aplicativo:</strong> por até 24 meses, para compreender a adoção de funcionalidades e melhorar o Serviço.</li>
            <li><strong>Registros de servidor, como endereços IP e horários de acesso:</strong> por até 24 meses, para monitoramento de segurança e solução de problemas.</li>
          </ul>
          <p>Os Dados de Uso seguem os prazos acima e poderão ser mantidos por mais tempo somente quando necessário para segurança, prevenção a fraudes ou cumprimento da lei.</p>
          <p>Podemos manter Dados Pessoais além desses prazos quando houver obrigação legal, como a conservação de registros financeiros para fins fiscais; necessidade de estabelecer, exercer ou defender direitos em processos; solicitação expressa sua para manter informações; ou limitações técnicas, como dados em cópias de segurança com exclusão programada.</p>
          <p>Você pode entrar em contato conosco para solicitar informações sobre o tempo de retenção dos seus Dados Pessoais.</p>
          <p>Quando os prazos terminam, excluímos ou anonimizamos os Dados Pessoais de acordo com os seguintes procedimentos:</p>
          <ul className="list-disc space-y-3 pl-6">
            <li><strong>Exclusão:</strong> os Dados Pessoais são removidos dos nossos sistemas e deixam de ser processados ativamente.</li>
            <li><strong>Cópias de segurança:</strong> cópias residuais podem permanecer em backups criptografados por um período limitado, conforme nosso cronograma de retenção, e não são restauradas, salvo quando necessário para segurança, recuperação de desastres ou cumprimento da lei.</li>
            <li><strong>Anonimização:</strong> em alguns casos, convertemos Dados Pessoais em informações estatísticas anônimas que não podem ser associadas a você. Essas informações podem ser mantidas indefinidamente para pesquisa e análise.</li>
          </ul>
        </Section>

        <Section id="transferencia" title="Transferência dos seus Dados Pessoais">
          <p>Suas informações, incluindo Dados Pessoais, são processadas nos escritórios operacionais da Empresa e em outros locais onde as partes envolvidas no processamento estejam situadas. Isso significa que as informações podem ser transferidas e mantidas em computadores fora do seu estado, província, país ou outra jurisdição, onde as leis de proteção de dados podem ser diferentes das aplicáveis na sua jurisdição.</p>
          <p>Quando exigido pela legislação aplicável, garantiremos que as transferências internacionais estejam sujeitas a salvaguardas apropriadas e, quando necessário, medidas complementares.</p>
          <p>A Empresa tomará todas as medidas razoavelmente necessárias para que seus dados sejam tratados de forma segura e de acordo com esta política. Nenhuma transferência de Dados Pessoais será realizada para uma organização ou país sem controles adequados, incluindo a segurança dos seus dados e de outras informações pessoais.</p>
        </Section>

        <Section id="exclusao" title="Exclusão dos seus Dados Pessoais">
          <p>Você tem o direito de excluir ou solicitar nossa ajuda para excluir os Dados Pessoais que coletamos sobre você.</p>
          <p>O Serviço pode permitir que você exclua determinadas informações diretamente no Aplicativo.</p>
          <p>Você pode atualizar, alterar ou excluir suas informações a qualquer momento acessando sua Conta, se possuir uma, e a área de configurações que permita gerenciar suas informações pessoais. Também pode entrar em contato conosco para solicitar acesso, correção ou exclusão dos Dados Pessoais que nos forneceu.</p>
          <p>Podemos precisar manter determinadas informações quando houver obrigação legal ou outra base legal para isso.</p>
        </Section>

        <Section id="divulgacao" title="Divulgação dos seus Dados Pessoais">
          <h3 className="font-semibold text-slate-900">Operações empresariais</h3>
          <p>Se a Empresa participar de uma fusão, aquisição ou venda de ativos, seus Dados Pessoais poderão ser transferidos. Avisaremos antes que sejam transferidos e passem a estar sujeitos a outra Política de Privacidade.</p>
          <h3 className="font-semibold text-slate-900">Cumprimento da lei</h3>
          <p>Em determinadas circunstâncias, a Empresa poderá ser obrigada a divulgar seus Dados Pessoais quando exigido por lei ou em resposta a solicitações válidas de autoridades públicas, como um tribunal ou órgão governamental.</p>
          <h3 className="font-semibold text-slate-900">Outras exigências legais</h3>
          <p>A Empresa poderá divulgar seus Dados Pessoais quando acreditar, de boa-fé, que isso é necessário para:</p>
          <ul className="list-disc space-y-3 pl-6">
            <li>Cumprir uma obrigação legal.</li>
            <li>Proteger e defender os direitos ou a propriedade da Empresa.</li>
            <li>Prevenir ou investigar possíveis irregularidades relacionadas ao Serviço.</li>
            <li>Proteger a segurança pessoal dos usuários do Serviço ou do público.</li>
            <li>Proteger-se contra responsabilização jurídica.</li>
          </ul>
        </Section>

        <Section id="seguranca" title="Segurança dos seus Dados Pessoais">
          <p>A segurança dos seus Dados Pessoais é importante para nós, mas nenhum método de transmissão pela Internet ou de armazenamento eletrônico é 100% seguro. Embora busquemos utilizar meios comercialmente aceitáveis para protegê-los, não podemos garantir sua segurança absoluta.</p>
        </Section>

        <Section id="menores" title="Privacidade de crianças e adolescentes">
          <p>Nosso Serviço não se destina a pessoas menores de 16 anos. Não coletamos intencionalmente informações de identificação pessoal de menores de 16 anos. Se você for responsável por uma criança ou adolescente e souber que ele nos forneceu Dados Pessoais, entre em contato conosco.</p>
          <p>Se tomarmos conhecimento de que coletamos Dados Pessoais de uma pessoa menor de 16 anos sem a verificação do consentimento dos pais ou responsáveis, tomaremos medidas para remover essas informações dos nossos servidores.</p>
          <p>Se precisarmos utilizar o consentimento como base legal para processar informações e a legislação do seu país exigir o consentimento de um responsável, poderemos solicitá-lo antes de coletar e utilizar essas informações.</p>
        </Section>

        <Section id="links" title="Links para outros sites">
          <p>O Serviço pode conter links para sites que não são operados por nós. Ao clicar em um link de terceiros, você será direcionado ao site correspondente. Recomendamos consultar a Política de Privacidade de cada site visitado.</p>
          <p>Não temos controle nem assumimos responsabilidade pelo conteúdo, pelas políticas de privacidade ou pelas práticas de sites e serviços de terceiros.</p>
        </Section>

        <Section id="alteracoes" title="Alterações nesta Política de Privacidade">
          <p>Podemos atualizar esta política periodicamente. Informaremos sobre alterações publicando a nova Política de Privacidade nesta página.</p>
          <p>Antes que a alteração entre em vigor, avisaremos por e-mail ou por um aviso em destaque no Serviço e atualizaremos a data de última atualização no início desta política.</p>
          <p>Recomendamos consultar esta política periodicamente. As alterações entram em vigor quando publicadas nesta página.</p>
        </Section>

        <Section id="contato" title="Entre em contato">
          <p>Se tiver dúvidas sobre esta Política de Privacidade, entre em contato pelo e-mail <a href={`mailto:${app.supportEmail}`} className="break-words font-semibold text-sky-800 underline underline-offset-4">{app.supportEmail}</a>.</p>
        </Section>
        <p className="mt-10 text-sm leading-7 text-slate-500">Política elaborada com o auxílio do <a href="https://www.termsfeed.com/privacy-policy-generator/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Gerador de Política de Privacidade do TermsFeed</a>.</p>
      </article>
    </main>
  );
}
