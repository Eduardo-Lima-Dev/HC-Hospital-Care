import SupportForm from "@/app/suporte/support-form";

export const metadata = {
  title: "Suporte — HC Hospital Care",
};

export default function SuportePage() {
  return (
    <section className="pt-4 sm:pt-6">
      <header className="rounded-3xl border border-black/10 bg-white px-6 py-8 sm:px-10">
        <p className="text-sm font-medium tracking-wide text-hc-green-support">
          Contato
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-hc-graphite sm:text-4xl">
          Suporte — HC Hospital Care
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-hc-graphite/75 sm:text-lg">
          Envie sua mensagem e ela será encaminhada diretamente para nossa
          equipe pelo e-mail{" "}
          <a className="font-medium underline" href="mailto:homelifead@gmail.com">
            homelifead@gmail.com
          </a>
          .
        </p>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-10">
          <SupportForm />
        </div>

        <aside className="rounded-3xl border border-black/10 bg-hc-offwhite p-6 text-center sm:p-8">
          <p className="text-sm font-semibold text-hc-graphite">
            Dicas para agilizar o atendimento
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-hc-graphite/75">
            <li className="flex items-start justify-center gap-3">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-hc-green-support" />
              Informe se você é Cliente ou Técnico.
            </li>
            <li className="flex items-start justify-center gap-3">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-hc-green-support" />
              Descreva o problema em poucas linhas e inclua detalhes relevantes.
            </li>
            <li className="flex items-start justify-center gap-3">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-hc-green-support" />
              Se houver urgência clínica, procure assistência imediata (SAMU 192).
            </li>
          </ul>

          <div className="mt-6 rounded-2xl border border-black/10 bg-white p-4 text-center">
            <p className="text-sm font-semibold text-hc-graphite">
              Alternativa
            </p>
            <p className="mt-1 text-sm leading-6 text-hc-graphite/70">
              Se preferir, envie e-mail direto para{" "}
              <a className="font-medium underline" href="mailto:homelifead@gmail.com">
                homelifead@gmail.com
              </a>
              .
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

