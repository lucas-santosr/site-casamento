import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null;

export type RsvpInput = {
  nome: string;
  telefone: string;
  email?: string;
  vai: boolean;
  acompanhantes: string[];
  restricoes?: string;
  mensagem?: string;
};

export async function saveRsvp(r: RsvpInput): Promise<"db" | "fallback"> {
  if (!supabase) return "fallback";
  const { error } = await supabase.from("rsvps").insert({
    nome: r.nome,
    telefone: r.telefone,
    email: r.email || null,
    vai: r.vai,
    acompanhantes: r.acompanhantes,
    total_pessoas: r.vai ? 1 + r.acompanhantes.length : 0,
    restricoes: r.restricoes || null,
    mensagem: r.mensagem || null,
  });
  if (error) throw error;
  return "db";
}

export async function saveGift(g: {
  gift_id: string;
  gift_nome: string;
  valor: number;
  metodo: "pix" | "cartao";
  convidado: string;
  mensagem?: string;
}) {
  if (!supabase) return;
  await supabase.from("presentes").insert({ ...g, mensagem: g.mensagem || null });
}
