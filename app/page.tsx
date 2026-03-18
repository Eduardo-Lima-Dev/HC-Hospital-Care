export default function Home() {
  return (
    <section className="pt-10 sm:pt-14">
      <div className="rounded-3xl border border-black/10 bg-white px-6 py-10 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)] sm:px-10 sm:py-14">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-hc-green-support">
            Sistema
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-hc-graphite sm:text-4xl">
            HC Hospital Care
          </h1>
          <p className="mt-4 text-base leading-7 text-hc-graphite/75 sm:text-lg">
            Acesse os <strong>Termos de Uso</strong> (Cliente e Técnico) ou fale
            com o nosso suporte enviando uma mensagem.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/termos"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-black/10 bg-hc-offwhite px-5 text-sm font-medium text-hc-graphite hover:bg-white"
            >
              Ler Termos de Uso
            </a>
            <a
              href="/politicas"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-black/10 bg-white px-5 text-sm font-medium text-hc-graphite hover:bg-hc-offwhite"
            >
              Política de Privacidade
            </a>
            <a
              href="/suporte"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-hc-green px-5 text-sm font-semibold text-hc-offwhite hover:opacity-95"
            >
              Abrir Suporte
            </a>
          </div>

          <div className="mt-10 grid gap-3 text-sm text-hc-graphite/70 sm:grid-cols-3">
            <div className="rounded-2xl border border-black/10 bg-white p-4">
              <p className="font-medium text-hc-graphite">Clareza</p>
              <p className="mt-1 leading-6">
                Termos organizados em seções curtas para leitura rápida.
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white p-4">
              <p className="font-medium text-hc-graphite">Transparência</p>
              <p className="mt-1 leading-6">
                Regras de pagamento, cancelamento e conduta descritas.
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white p-4">
              <p className="font-medium text-hc-graphite">Suporte</p>
              <p className="mt-1 leading-6">
                Formulário direto para nossa equipe por e-mail.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
