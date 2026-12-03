import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db } from "./_db";

/**
 * Cria um checkout de cartão para um presente e devolve { url }.
 * PAYMENT_PROVIDER=asaas (menor taxa no crédito) | mercadopago
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { gift_id, gift_nome, valor, convidado, mensagem } = req.body ?? {};
  const v = Number(valor);
  if (!gift_id || !gift_nome || !convidado || !(v >= 10 && v <= 20000))
    return res.status(400).json({ error: "Dados inválidos" });

  const site = process.env.SITE_URL ?? `https://${req.headers.host}`;
  const provider = process.env.PAYMENT_PROVIDER ?? "asaas";
  const ref = `${gift_id}__${Date.now()}`;

  try {
    let url: string, providerRef: string;

    if (provider === "mercadopago") {
      const r = await fetch("https://api.mercadopago.com/checkout/preferences", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [{ id: gift_id, title: `Presente: ${gift_nome}`, quantity: 1, unit_price: v, currency_id: "BRL" }],
          external_reference: ref,
          payment_methods: { installments: 12, excluded_payment_types: [{ id: "ticket" }] },
          back_urls: {
            success: `${site}/presentes?status=sucesso`,
            failure: `${site}/presentes?status=erro`,
            pending: `${site}/presentes?status=sucesso`,
          },
          auto_return: "approved",
          notification_url: `${site}/api/webhook?provider=mercadopago&token=${process.env.WEBHOOK_TOKEN ?? ""}`,
          statement_descriptor: "CASAMENTO",
        }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(JSON.stringify(j));
      url = j.init_point; providerRef = ref;
    } else {
      const base = process.env.ASAAS_BASE_URL ?? "https://api.asaas.com/v3";
      const r = await fetch(`${base}/paymentLinks`, {
        method: "POST",
        headers: { access_token: process.env.ASAAS_API_KEY ?? "", "Content-Type": "application/json", "User-Agent": "site-casamento" },
        body: JSON.stringify({
          name: `Presente: ${gift_nome}`.slice(0, 100),
          description: `De: ${convidado}`.slice(0, 500),
          value: v,
          billingType: "CREDIT_CARD",
          chargeType: "INSTALLMENT",
          maxInstallmentCount: 12,
          dueDateLimitDays: 3,
          notificationEnabled: false,
          callback: { successUrl: `${site}/presentes?status=sucesso`, autoRedirect: true },
        }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(JSON.stringify(j));
      url = j.url; providerRef = j.id;
    }

    await db("presentes", "POST", {
      gift_id, gift_nome, valor: v, metodo: "cartao", convidado: String(convidado).slice(0, 120),
      mensagem: mensagem ? String(mensagem).slice(0, 1000) : null, status: "pendente", provider, provider_ref: providerRef,
    });
    return res.status(200).json({ url });
  } catch (e) {
    console.error("checkout error", e);
    return res.status(502).json({ error: "Falha ao criar pagamento" });
  }
}
