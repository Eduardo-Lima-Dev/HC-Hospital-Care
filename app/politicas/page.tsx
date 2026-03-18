export const metadata = {
  title: "Política de Privacidade — HC Hospital Care",
};

export default function PoliticasPage() {
  return (
    <section className="pt-4 sm:pt-6">
      <header className="rounded-3xl border border-black/10 bg-white px-6 py-8 sm:px-10">
        <p className="text-sm font-medium tracking-wide text-hc-green-support">
          Documentação legal
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-hc-graphite sm:text-4xl">
          Política de Privacidade — HC Hospital Care
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-hc-graphite/75 sm:text-lg">
          Esta Política explica quais dados coletamos, por quê, com quem
          compartilhamos e seus direitos conforme a LGPD (Lei 13.709/2018).
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="#principios"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-black/10 bg-hc-offwhite px-5 text-sm font-medium text-hc-graphite hover:bg-white"
          >
            Princípios e escopo
          </a>
          <a
            href="#cliente"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-black/10 bg-hc-offwhite px-5 text-sm font-medium text-hc-graphite hover:bg-white"
          >
            Política do Cliente
          </a>
          <a
            href="#tecnico"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-black/10 bg-hc-offwhite px-5 text-sm font-medium text-hc-graphite hover:bg-white"
          >
            Política do Técnico
          </a>
          <a
            href="/suporte"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-hc-green px-5 text-sm font-semibold text-hc-offwhite hover:opacity-95"
          >
            Contatar suporte
          </a>
        </div>
      </header>

      <div className="mt-6 space-y-6">
        <article
          id="principios"
          className="rounded-3xl border border-black/10 bg-white px-6 py-8 sm:px-10"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-hc-graphite">
            1.1. Princípios e escopo
          </h2>
          <p className="mt-4 text-base leading-7 text-hc-graphite/80">
            A HC trata dados pessoais conforme a LGPD (Lei 13.709/2018). Esta
            Política explica quais dados coletamos, por quê, com quem
            compartilhamos e seus direitos.
          </p>
        </article>

        <article
          id="cliente"
          className="rounded-3xl border border-black/10 bg-white px-6 py-8 sm:px-10"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-hc-graphite">
            1.2. Política de Privacidade do Cliente (Usuário/Paciente)
          </h2>

          <ol className="mt-6 space-y-5 pl-5 text-base leading-7 text-hc-graphite/80">
            <li className="list-decimal">
              <strong className="text-hc-graphite">Quais dados coletamos</strong>
              <div className="mt-2">Podemos coletar:</div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  Dados cadastrais: nome, CPF (quando aplicável), e-mail,
                  telefone, data de nascimento;
                </li>
                <li>
                  Dados do paciente: nome, idade, necessidades, histórico
                  relevante informado, anexos (prescrições/orientações);
                </li>
                <li>
                  Dados de agendamento: endereço, localização aproximada,
                  data/horário, tipo de atendimento;
                </li>
                <li>
                  Dados de pagamento: status de cobrança, identificadores de
                  transação (não armazenamos dados completos de cartão; isso
                  fica com o provedor);
                </li>
                <li>
                  Dados de uso: logs, IP, dispositivo, eventos de navegação no
                  app;
                </li>
                <li>Comunicação: mensagens e solicitações enviadas no suporte.</li>
              </ul>
            </li>

            <li className="list-decimal">
              <strong className="text-hc-graphite">
                Finalidades do tratamento
              </strong>
              <div className="mt-2">Usamos os dados para:</div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>criar/gerir conta e autenticação;</li>
                <li>processar solicitações e alocar profissionais;</li>
                <li>realizar triagem e segurança do atendimento;</li>
                <li>
                  processar pagamentos, prevenir fraude e emitir comprovantes;
                </li>
                <li>suporte, auditoria e melhoria do serviço;</li>
                <li>cumprir obrigações legais/regulatórias.</li>
              </ul>
            </li>

            <li className="list-decimal">
              <strong className="text-hc-graphite">Base legal</strong>
              <div className="mt-2">O tratamento pode ocorrer por:</div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>execução de contrato/serviço;</li>
                <li>cumprimento de obrigação legal/regulatória;</li>
                <li>
                  legítimo interesse (segurança, prevenção a fraudes, melhoria);
                </li>
                <li>
                  consentimento (quando exigido, ex.: comunicações específicas).
                </li>
              </ul>
            </li>

            <li className="list-decimal">
              <strong className="text-hc-graphite">
                Compartilhamento de dados
              </strong>
              <div className="mt-2">Podemos compartilhar com:</div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  profissionais alocados, apenas o necessário para executar o
                  atendimento;
                </li>
                <li>provedores de pagamento e antifraude;</li>
                <li>infraestrutura/hosting, analytics e notificações;</li>
                <li>autoridades, quando exigido por lei.</li>
              </ul>
              <div className="mt-2">
                <strong className="text-hc-graphite">
                  Nunca vendemos dados pessoais.
                </strong>
              </div>
            </li>

            <li className="list-decimal">
              <strong className="text-hc-graphite">Retenção e segurança</strong>
              <div className="mt-2">
                Guardamos dados pelo tempo necessário ao serviço e obrigações
                legais. Adotamos medidas técnicas e administrativas (controle de
                acesso, criptografia quando aplicável, monitoramento).
              </div>
            </li>

            <li className="list-decimal">
              <strong className="text-hc-graphite">Direitos do titular</strong>
              <div className="mt-2">
                Você pode solicitar: confirmação, acesso, correção,
                anonimização, portabilidade, eliminação (quando possível),
                informação de compartilhamento e revogação de consentimento.
              </div>
            </li>
          </ol>
        </article>

        <article
          id="tecnico"
          className="rounded-3xl border border-black/10 bg-white px-6 py-8 sm:px-10"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-hc-graphite">
            1.3. Política de Privacidade do Técnico/Enfermeiro (Prestador)
          </h2>

          <ol className="mt-6 space-y-5 pl-5 text-base leading-7 text-hc-graphite/80">
            <li className="list-decimal">
              <strong className="text-hc-graphite">Quais dados coletamos</strong>
              <div className="mt-2">Podemos coletar:</div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  dados cadastrais e profissionais: nome, CPF, endereço,
                  telefone, e-mail;
                </li>
                <li>
                  documentos: COREN, certificados, foto, dados para verificação;
                </li>
                <li>
                  dados operacionais: disponibilidade, histórico de
                  atendimentos, avaliações, registros de conformidade;
                </li>
                <li>
                  dados financeiros: dados para repasse (ex.: chave PIX/dados
                  bancários), identificadores de transação;
                </li>
                <li>logs e uso do app.</li>
              </ul>
            </li>

            <li className="list-decimal">
              <strong className="text-hc-graphite">
                Finalidades do tratamento
              </strong>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>validar elegibilidade, segurança e compliance;</li>
                <li>intermediar e operar atendimentos;</li>
                <li>repasses financeiros e auditoria;</li>
                <li>prevenção a fraudes e qualidade do serviço;</li>
                <li>cumprimento legal/regulatório.</li>
              </ul>
            </li>

            <li className="list-decimal">
              <strong className="text-hc-graphite">Compartilhamento</strong>
              <div className="mt-2">Podemos compartilhar com:</div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  clientes/pacientes (dados mínimos do perfil profissional para
                  confiança e execução do serviço);
                </li>
                <li>provedores de pagamento/repasse e antifraude;</li>
                <li>parceiros de verificação documental;</li>
                <li>autoridades, quando exigido.</li>
              </ul>
            </li>

            <li className="list-decimal">
              <strong className="text-hc-graphite">Retenção e segurança</strong>
              <div className="mt-2">
                Retemos pelo período necessário para auditoria, disputas e
                obrigações legais. Aplicamos controles de acesso e trilhas de
                auditoria.
              </div>
            </li>

            <li className="list-decimal">
              <strong className="text-hc-graphite">Direitos</strong>
              <div className="mt-2">
                Você pode solicitar acesso/correção/eliminação (quando possível),
                portabilidade e informações de tratamento conforme LGPD.
              </div>
            </li>
          </ol>
        </article>

        <aside className="rounded-3xl border border-black/10 bg-hc-offwhite px-6 py-6 sm:px-10">
          <p className="text-sm font-medium text-hc-graphite">
            Quer exercer seus direitos ou tirar dúvidas?
          </p>
          <p className="mt-2 text-sm leading-6 text-hc-graphite/70">
            Use a página de suporte para enviar uma solicitação. Se preferir,
            envie e-mail para{" "}
            <a className="font-medium underline" href="mailto:homelifead@gmail.com">
              homelifead@gmail.com
            </a>
            .
          </p>
          <div className="mt-4">
            <a
              href="/suporte"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-hc-green-support px-5 text-sm font-semibold text-hc-offwhite hover:opacity-95"
            >
              Ir para Suporte
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}

