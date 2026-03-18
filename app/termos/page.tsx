export default function TermosPage() {
  return (
    <section className="pt-4 sm:pt-6">
      <header className="rounded-3xl border border-black/10 bg-white px-6 py-8 sm:px-10">
        <p className="text-sm font-medium tracking-wide text-hc-green-support">
          Documentação legal
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-hc-graphite sm:text-4xl">
          Termos de Uso — HC Hospital Care
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-hc-graphite/75 sm:text-lg">
          Leia com atenção. Estes termos valem para{" "}
          <strong>Clientes (Usuário/Paciente/Responsável)</strong> e para{" "}
          <strong>Técnicos/Enfermeiros (Prestadores)</strong>.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="#cliente"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-black/10 bg-hc-offwhite px-5 text-sm font-medium text-hc-graphite hover:bg-white"
          >
            Termos do Cliente
          </a>
          <a
            href="#tecnico"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-black/10 bg-hc-offwhite px-5 text-sm font-medium text-hc-graphite hover:bg-white"
          >
            Termos do Técnico
          </a>
          <a
            href="/suporte"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-hc-green px-5 text-sm font-semibold text-hc-offwhite hover:opacity-95"
          >
            Precisa de ajuda?
          </a>
        </div>
      </header>

      <div className="mt-6 space-y-6">
        <article
          id="cliente"
          className="rounded-3xl border border-black/10 bg-white px-6 py-8 sm:px-10"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-hc-graphite">
            3.1. Termos de Uso do Cliente (Usuário/Paciente/Responsável)
          </h2>

          <ol className="mt-6 space-y-4 pl-5 text-base leading-7 text-hc-graphite/80">
            <li className="list-decimal">
              <strong className="text-hc-graphite">Aceitação</strong>
              <div>
                Ao criar conta, acessar ou usar o app HC Hospital Care, você
                concorda com estes Termos e com a Política de Privacidade.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">O que a HC oferece</strong>
              <div>
                A HC disponibiliza uma plataforma para solicitação, triagem,
                agendamento e gestão de serviços de assistência de enfermagem
                domiciliar e intrahospitalar, incluindo a alocação de
                profissionais conforme disponibilidade, perfil e critérios de
                segurança.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">
                Cadastro e veracidade das informações
              </strong>
              <div>
                Você declara que as informações fornecidas (dados pessoais,
                dados do paciente, endereço, contato, orientações clínicas) são
                verdadeiras e atualizadas. Informações incorretas podem
                comprometer o atendimento e gerar cancelamento.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">
                Solicitações, triagem e confirmação
              </strong>
              <div>
                Toda solicitação passa por análise/triagem e disponibilidade
                operacional. A confirmação ocorre quando o app indicar{" "}
                <span className="rounded-md bg-hc-offwhite px-2 py-0.5 font-medium text-hc-graphite">
                  “Confirmado”
                </span>{" "}
                e, se aplicável, após pagamento. A HC pode solicitar informações
                adicionais para garantir segurança do paciente e do profissional.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">
                Responsabilidades do cliente
              </strong>
              <div>Você concorda em:</div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  Fornecer acesso seguro ao local de atendimento e condições
                  mínimas de execução;
                </li>
                <li>
                  Informar restrições relevantes (alergias, riscos, histórico,
                  orientações médicas);
                </li>
                <li>Respeitar normas de conduta e não assediar ou constranger profissionais.</li>
              </ul>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">
                Pagamento, taxas e cancelamento
              </strong>
              <div>
                Valores, taxas e regras de cancelamento aparecem antes da
                confirmação. Cancelamentos e reagendamentos seguem a política
                exibida no app, podendo haver taxa operacional conforme o
                momento do cancelamento e o status do profissional.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">
                Limitações e não substituição médica
              </strong>
              <div>
                A HC não substitui serviços de urgência/emergência. Em casos
                graves, o usuário deve acionar SAMU 192 ou atendimento médico
                imediato. A atuação do profissional de enfermagem segue
                protocolos e limites legais.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">
                Conduta e suspensão de conta
              </strong>
              <div>
                A HC pode suspender/encerrar contas em caso de: fraude, abuso,
                ameaças, assédio, uso indevido do app ou violação destes Termos.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">Propriedade intelectual</strong>
              <div>
                O app, marca, identidade visual e conteúdos são da HC. É
                proibida a reprodução não autorizada.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">Alterações dos Termos</strong>
              <div>
                A HC pode atualizar estes Termos. O uso contínuo do app após
                atualização indica concordância.
              </div>
            </li>
          </ol>
        </article>

        <article
          id="tecnico"
          className="rounded-3xl border border-black/10 bg-white px-6 py-8 sm:px-10"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-hc-graphite">
            Termos de Uso do Técnico/Enfermeiro (Prestador)
          </h2>

          <ol className="mt-6 space-y-4 pl-5 text-base leading-7 text-hc-graphite/80">
            <li className="list-decimal">
              <strong className="text-hc-graphite">Aceitação e elegibilidade</strong>
              <div>Ao se cadastrar como profissional, você declara:</div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>possuir registro ativo e regular (quando aplicável);</li>
                <li>ter competência técnica para os serviços ofertados;</li>
                <li>cumprir normas éticas e legais da profissão.</li>
              </ul>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">Natureza da relação</strong>
              <div>
                O profissional atua como prestador de serviços (não
                necessariamente empregado). Regras comerciais, repasses e
                condições são definidas no app/contrato operacional da HC.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">Verificação e compliance</strong>
              <div>
                A HC pode solicitar documentos (ex.: COREN, certificados,
                identidade) e realizar verificação. Informações falsas implicam
                bloqueio e medidas cabíveis.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">
                Aceite de atendimentos e pontualidade
              </strong>
              <div>
                Você escolhe aceitar ou recusar atendimentos, quando disponível.
                Após aceitar, deve cumprir pontualidade, protocolos e
                comunicação via app.
              </div>
              <div className="mt-2">
                No-show, atrasos recorrentes ou cancelamentos indevidos podem
                gerar penalidades, bloqueio e/ou retenções conforme política.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">Conduta e segurança</strong>
              <div>É obrigatório:</div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>manter postura profissional, sigilo e respeito;</li>
                <li>não solicitar pagamentos “por fora”;</li>
                <li>
                  seguir protocolos de segurança do paciente e do próprio
                  profissional;
                </li>
                <li>reportar incidentes via app/canais oficiais.</li>
              </ul>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">Pagamentos e repasses</strong>
              <div>
                Repasses seguem regras do app (prazos, taxas, políticas
                antifraude). A HC pode reter valores em caso de disputa,
                chargeback, indícios de fraude ou auditoria.
              </div>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">Proibições</strong>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>captar clientes por fora usando dados obtidos no app;</li>
                <li>compartilhar dados sensíveis;</li>
                <li>falsificar atendimentos;</li>
                <li>descumprir protocolos e normas.</li>
              </ul>
            </li>
            <li className="list-decimal">
              <strong className="text-hc-graphite">Suspensão e desligamento</strong>
              <div>
                A HC pode suspender/encerrar o cadastro por: fraude, conduta
                inadequada, irregularidade documental, reclamações graves,
                descumprimento de protocolos.
              </div>
            </li>
          </ol>
        </article>

        <aside className="rounded-3xl border border-black/10 bg-hc-offwhite px-6 py-6 sm:px-10">
          <p className="text-sm font-medium text-hc-graphite">
            Dúvidas sobre estes termos?
          </p>
          <p className="mt-2 text-sm leading-6 text-hc-graphite/70">
            Acesse o suporte para enviar uma mensagem. Se preferir, envie e-mail
            para{" "}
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

