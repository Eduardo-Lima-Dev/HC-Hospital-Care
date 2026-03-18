## HC Hospital Care

Páginas simples de **Termos de Uso** (Cliente e Técnico) e **Suporte** com formulário que envia e-mail para `homelifead@gmail.com`.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Rotas

- **/**: Home
- **/termos**: Termos de Uso (Cliente e Técnico)
- **/politicas**: Política de Privacidade (Cliente e Técnico)
- **/suporte**: Formulário de suporte

### Envio de e-mail (Suporte)

O endpoint `POST /api/suporte` envia e-mail via **Resend**. Para ativar:

1. Copie `.env.example` para `.env.local`
2. Preencha `RESEND_API_KEY`
3. (Opcional) Configure `RESEND_FROM` com um remetente validado no Resend

### Tipografia e cores

- **Cores**: `#003324`, `#2E6F5B`, `#F4F6F4`, `#1D1D1D`
- **Fontes** (conforme brand): *Neue Montreal* (títulos) e *Arboria* (texto)

> As fontes são referenciadas por nome e dependem de estarem disponíveis no ambiente (ou de você adicioná-las via font files / provider).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
