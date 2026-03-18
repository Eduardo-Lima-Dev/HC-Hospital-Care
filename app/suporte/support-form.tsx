"use client";

import { useMemo, useState } from "react";

type FormState = {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
};

type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success" }
  | { status: "error"; message: string };

const initialForm: FormState = {
  nome: "",
  email: "",
  assunto: "",
  mensagem: "",
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function SupportForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submit, setSubmit] = useState<SubmitState>({ status: "idle" });

  const canSubmit = useMemo(() => {
    const nomeOk = form.nome.trim().length >= 2;
    const emailOk = isValidEmail(form.email);
    const assuntoOk = form.assunto.trim().length >= 3;
    const msgOk = form.mensagem.trim().length >= 10;
    return nomeOk && emailOk && assuntoOk && msgOk;
  }, [form]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit || submit.status === "loading") return;

    setSubmit({ status: "loading" });
    try {
      const res = await fetch("/api/suporte", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok: true }
        | { ok: false; error?: string }
        | null;

      if (!res.ok || !data || data.ok !== true) {
        const message =
          (data && "error" in data && data.error) ||
          "Não foi possível enviar agora. Tente novamente em instantes.";
        setSubmit({ status: "error", message });
        return;
      }

      setSubmit({ status: "success" });
      setForm(initialForm);
    } catch {
      setSubmit({
        status: "error",
        message:
          "Falha de conexão ao enviar. Verifique sua internet e tente novamente.",
      });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-hc-graphite">Nome</span>
          <input
            value={form.nome}
            onChange={(e) => setForm((s) => ({ ...s, nome: e.target.value }))}
            className="h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-sm text-hc-graphite outline-none ring-0 placeholder:text-hc-graphite/35 focus:border-hc-green-support focus:outline-none focus:ring-2 focus:ring-hc-green-support/20"
            placeholder="Seu nome"
            autoComplete="name"
            minLength={2}
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-hc-graphite">E-mail</span>
          <input
            value={form.email}
            onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
            className="h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-sm text-hc-graphite outline-none ring-0 placeholder:text-hc-graphite/35 focus:border-hc-green-support focus:outline-none focus:ring-2 focus:ring-hc-green-support/20"
            placeholder="seuemail@exemplo.com"
            autoComplete="email"
            inputMode="email"
            required
          />
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-medium text-hc-graphite">Assunto</span>
        <input
          value={form.assunto}
          onChange={(e) => setForm((s) => ({ ...s, assunto: e.target.value }))}
          className="h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-sm text-hc-graphite outline-none ring-0 placeholder:text-hc-graphite/35 focus:border-hc-green-support focus:outline-none focus:ring-2 focus:ring-hc-green-support/20"
          placeholder="Ex.: Dúvida sobre termos / Problema no acesso"
          minLength={3}
          required
        />
      </label>

      <label className="space-y-2">
        <span className="text-sm font-medium text-hc-graphite">Mensagem</span>
        <textarea
          value={form.mensagem}
          onChange={(e) => setForm((s) => ({ ...s, mensagem: e.target.value }))}
          className="min-h-36 w-full resize-y rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm leading-6 text-hc-graphite outline-none ring-0 placeholder:text-hc-graphite/35 focus:border-hc-green-support focus:outline-none focus:ring-2 focus:ring-hc-green-support/20"
          placeholder="Descreva sua solicitação com o máximo de clareza possível."
          minLength={10}
          required
        />
      </label>

      <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={!canSubmit || submit.status === "loading"}
          className="inline-flex h-11 items-center justify-center rounded-xl bg-hc-green px-5 text-sm font-semibold text-hc-offwhite disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submit.status === "loading" ? "Enviando..." : "Enviar para o suporte"}
        </button>

        <p className="text-xs leading-5 text-hc-graphite/60">
          Ao enviar, você concorda em compartilhar as informações acima para
          fins de atendimento.
        </p>
      </div>

      {submit.status === "success" ? (
        <div className="rounded-2xl border border-black/10 bg-hc-offwhite p-4 text-sm text-hc-graphite">
          <p className="font-semibold">Mensagem enviada com sucesso.</p>
          <p className="mt-1 text-hc-graphite/70">
            Se necessário, nossa equipe responderá pelo e-mail informado.
          </p>
        </div>
      ) : null}

      {submit.status === "error" ? (
        <div className="rounded-2xl border border-black/10 bg-white p-4 text-sm text-hc-graphite">
          <p className="font-semibold">Não foi possível enviar.</p>
          <p className="mt-1 text-hc-graphite/70">{submit.message}</p>
          <p className="mt-3 text-hc-graphite/70">
            Alternativa: envie diretamente para{" "}
            <a className="font-medium underline" href="mailto:homelifead@gmail.com">
              homelifead@gmail.com
            </a>
            .
          </p>
        </div>
      ) : null}
    </form>
  );
}

