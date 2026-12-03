# Site do casamento

React + Vite (front) · Vercel Functions (`/api`) · Supabase (RSVP e presentes).

## Editar conteúdo
- `src/config/wedding.ts`: nomes, data, locais, história, programação, dress code, Pix, FAQ
- `src/config/gifts.ts`: lista de presentes (cotas)
- `src/styles.css` (topo): paleta de cores
- `public/img/`: fotos (`capa.jpg`, `historia-1..3.jpg`, `local.jpg`)

## Rodar local
    npm install && npm run dev

## Deploy (aprox. 15 min)
1. **Supabase**: crie o projeto e rode `supabase/schema.sql` no SQL Editor.
2. **Vercel**: importe o repositório e configure as variáveis de `.env.example`.
3. **Gateway de cartão** (escolha um em `PAYMENT_PROVIDER`):
   - Asaas: crie a conta, gere a API key e cadastre o webhook `https://SEU-SITE/api/webhook?provider=asaas` com o token = `WEBHOOK_TOKEN`
   - Mercado Pago: pegue o Access Token de produção em "Suas integrações"
4. Domínio: `.com.br` no registro.br (cerca de R$ 40/ano) e aponte para a Vercel.

## Pagamentos
- **Pix**: BR Code estático gerado no navegador para a chave Pix de vocês. O dinheiro cai direto na conta, sem intermediário e sem taxa (PF). O convidado clica em "Já fiz o Pix" e o registro fica na tabela `presentes`.
- **Cartão**: o checkout hospedado do gateway (PCI fica com ele) e o webhook marcam o presente como `pago`.

## Acompanhar
No Supabase, Table Editor: `rsvps`, `presentes` e as views `resumo_rsvp` e `resumo_presentes`.
Sem Supabase configurado, o RSVP cai como fallback no WhatsApp do contato.
