-- ============================================================
-- SETUP DATABASE KUKURIKU DI SUPABASE
-- Cara pakai: buka Supabase Dashboard project kamu > SQL Editor
-- > New query > paste semua isi file ini > klik Run
-- ============================================================

-- 1. Buat tabel orders
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  table_number int not null,
  items jsonb not null,
  total_price int not null,
  status text not null default 'pending' check (status in ('pending','processing','done')),
  notes text,
  created_at timestamptz not null default now()
);

-- 2. Aktifkan Row Level Security (WAJIB, ini bagian keamanannya)
alter table orders enable row level security;

-- 3. Customer (pengunjung, tanpa login) HANYA boleh membuat pesanan baru
--    Mereka TIDAK bisa membaca/melihat pesanan orang lain
create policy "public dapat insert pesanan"
on orders for insert
to anon
with check (true);

-- 4. Hanya kasir yang sudah login (authenticated) yang boleh
--    melihat & mengubah status pesanan
create policy "kasir dapat baca semua pesanan"
on orders for select
to authenticated
using (true);

create policy "kasir dapat update status pesanan"
on orders for update
to authenticated
using (true);

-- 5. Aktifkan Realtime supaya pesanan baru langsung muncul
--    di dashboard kasir tanpa perlu refresh halaman
alter publication supabase_realtime add table orders;
