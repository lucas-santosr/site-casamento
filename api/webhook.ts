import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db } from "./_db";

/** Marca o presente como pago quando o gateway confirma. Protegido por ?token=WEBHOOK_TOKEN. */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const token = process.env.WEBHOOK_TOKEN;
  const provider = req.query.provider ?? "asaas";
  // Asaas envia o token no header asaas-access-token; MP recebe na query string
  const got = provider === "asaas" ? req.headers["asaas-access-token"] : req.query.token;
  if (!token || got !== token) return res.status(401).end();

  try {
    if (provider === "mercadopago") {
      const id = req.body?.data?.id ?? req.query["data.id"];
      if (req.body?.type === "payment" && id) {
        const r = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, {
          headers: { Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}` },
        });
        const p = await r.json();
        if (p.status === "approved" && p.external_reference)
          await db(`presentes?provider_ref=eq.${encodeURIComponent(p.external_reference)}`, "PATCH", { status: "pago" });
      }
    } else {
      const ev = req.body?.event, p = req.body?.payment;
      if ((ev === "PAYMENT_CONFIRMED" || ev === "PAYMENT_RECEIVED") && p?.paymentLink)
        await db(`presentes?provider_ref=eq.${encodeURIComponent(p.paymentLink)}`, "PATCH", { status: "pago" });
    }
  } catch (e) {
    console.error("webhook error", e);
  }
  return res.status(200).json({ ok: true });
}
