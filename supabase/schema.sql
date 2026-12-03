-- Rode no Supabase: SQL Editor > New query > Run

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nome text not null check (char_length(nome) between 3 and 120),
  telefone text not null check (char_length(telefone) between 10 and 15),
  email text,
  vai boolean not null,
  acompanhantes text[] not null default '{}',
  total_pessoas int not null default 0 check (total_pessoas between 0 and 10),
  restricoes text,
  mensagem text check (char_length(mensagem) <= 1000)
);

create table if not exists public.presentes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  gift_id text not null,
  gift_nome text not null,
  valor numeric(10,2) not null check (valor > 0 and valor <= 20000),
  metodo text not null check (metodo in ('pix','cartao')),
  convidado text not null,
  mensagem text,
  status text not null default 'informado', -- pix: informado | cartão: pendente -> pago
  provider text,
  provider_ref text
);

alter table public.rsvps enable row level security;
alter table public.presentes enable row level security;

-- Convidados (chave anon) só podem INSERIR. Ninguém lê pelo site.
create policy "anon insere rsvp" on public.rsvps for insert to anon with check (true);
create policy "anon informa pix" on public.presentes for insert to anon
  with check (metodo = 'pix' and status = 'informado');

-- Visões para vocês acompanharem no painel do Supabase
create or replace view public.resumo_rsvp as
select
  count(*) filter (where vai) as confirmados_convites,
  coalesce(sum(total_pessoas) filter (where vai), 0) as total_pessoas,
  count(*) filter (where not vai) as nao_vao
from public.rsvps;

create or replace view public.resumo_presentes as
select metodo, status, count(*) as qtd, sum(valor) as total
from public.presentes group by metodo, status order by metodo, status;

revoke all on public.resumo_rsvp, public.resumo_presentes from anon, authenticated;
