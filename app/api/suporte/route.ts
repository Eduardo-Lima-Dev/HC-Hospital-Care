import { Resend } from "resend";
import { NextResponse } from "next/server";

type SupportPayload = {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function normalize(payload: SupportPayload) {
  return {
    nome: payload.nome.trim(),
    email: payload.email.trim(),
    assunto: payload.assunto.trim(),
    mensagem: payload.mensagem.trim(),
  };
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Servidor de e-mail não configurado. Defina RESEND_API_KEY no ambiente.",
      },
      { status: 500 },
    );
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "JSON inválido." },
      { status: 400 },
    );
  }

  const body = json as Partial<SupportPayload>;
  const payload: SupportPayload = {
    nome: String(body.nome ?? ""),
    email: String(body.email ?? ""),
    assunto: String(body.assunto ?? ""),
    mensagem: String(body.mensagem ?? ""),
  };

  const v = normalize(payload);
  if (v.nome.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Informe um nome válido." },
      { status: 400 },
    );
  }
  if (!isValidEmail(v.email)) {
    return NextResponse.json(
      { ok: false, error: "Informe um e-mail válido." },
      { status: 400 },
    );
  }
  if (v.assunto.length < 3) {
    return NextResponse.json(
      { ok: false, error: "Informe um assunto válido." },
      { status: 400 },
    );
  }
  if (v.mensagem.length < 10) {
    return NextResponse.json(
      { ok: false, error: "A mensagem precisa ter ao menos 10 caracteres." },
      { status: 400 },
    );
  }

  const resend = new Resend(key);
  const to = "homelifead@gmail.com";
  const from =
    process.env.RESEND_FROM?.trim() || "HC Hospital Care <onboarding@resend.dev>";

  try {
    await resend.emails.send({
      from,
      to,
      replyTo: v.email,
      subject: `[Suporte] ${v.assunto}`,
      text: [
        "Nova mensagem de suporte — HC Hospital Care",
        "",
        `Nome: ${v.nome}`,
        `E-mail: ${v.email}`,
        `Assunto: ${v.assunto}`,
        "",
        "Mensagem:",
        v.mensagem,
      ].join("\n"),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Falha ao enviar e-mail. Tente novamente." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

