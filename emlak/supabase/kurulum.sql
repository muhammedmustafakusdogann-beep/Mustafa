-- Supabase > SQL Editor'da bir kez çalıştırılır.
-- Sonra Authentication > Users'dan ofis kullanıcısı eklenir ve en alttaki satır onun kimliğiyle çalıştırılır.

create table public.yoneticiler (
  user_id uuid primary key references auth.users on delete cascade
);
alter table public.yoneticiler enable row level security; -- kural yok: kimse doğrudan okuyamaz

create function public.yonetici_mi() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.yoneticiler where user_id = (select auth.uid())) $$;

create table public.ilanlar (
  id uuid primary key default gen_random_uuid(),
  olusturma timestamptz not null default now(),
  slug text not null unique,
  baslik text not null check (char_length(baslik) between 5 and 90),
  islem text not null check (islem in ('satilik','kiralik','devren','kat-karsiligi')),
  tur text not null check (tur in ('konut','isyeri','arsa')),
  fiyat bigint check (fiyat > 0),
  ilce text not null,
  bolge text not null,
  brut integer check (brut > 0),
  net integer check (net > 0),
  oda text, kat text,
  bina_yasi integer check (bina_yasi >= 0),
  ek jsonb not null default '[]',
  ilan_no text unique,
  aciklama text not null default '',
  fotolar text[] not null default '{}',
  temsili boolean not null default false,
  dogrulama text check (dogrulama like 'https://%'),
  yayinda boolean not null default false,
  one_cikan boolean not null default false
);
alter table public.ilanlar enable row level security;
create policy "herkes yayindakini gorur" on public.ilanlar for select using (yayinda or (select public.yonetici_mi()));
create policy "yonetici ekler" on public.ilanlar for insert to authenticated with check ((select public.yonetici_mi()));
create policy "yonetici degistirir" on public.ilanlar for update to authenticated using ((select public.yonetici_mi())) with check ((select public.yonetici_mi()));
create policy "yonetici siler" on public.ilanlar for delete to authenticated using ((select public.yonetici_mi()));

create table public.talepler (
  id uuid primary key default gen_random_uuid(),
  tarih timestamptz not null default now(),
  tur text not null check (tur in ('degerleme','ilan','iletisim')),
  ad text not null check (char_length(ad) between 2 and 80),
  telefon text not null check (telefon ~ '^0[0-9]{10}$'),
  mesaj text not null default '' check (char_length(mesaj) <= 2000),
  durum text not null default 'yeni' check (durum in ('yeni','arandi'))
);
alter table public.talepler enable row level security;
-- Ziyaretçi yalnızca gönderebilir; tarih ve durumu kendisi belirleyemez
revoke insert on public.talepler from anon, authenticated;
grant insert (tur, ad, telefon, mesaj) on public.talepler to anon, authenticated;
create policy "herkes talep birakir" on public.talepler for insert to anon, authenticated with check (true);
create policy "yonetici talepleri gorur" on public.talepler for select to authenticated using ((select public.yonetici_mi()));
create policy "yonetici talebi isaretler" on public.talepler for update to authenticated using ((select public.yonetici_mi())) with check ((select public.yonetici_mi()));
create policy "yonetici talebi siler" on public.talepler for delete to authenticated using ((select public.yonetici_mi()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotolar', 'fotolar', true, 8388608, array['image/jpeg','image/png','image/webp']);
create policy "yonetici foto yukler" on storage.objects for insert to authenticated with check (bucket_id = 'fotolar' and (select public.yonetici_mi()));
create policy "yonetici foto siler" on storage.objects for delete to authenticated using (bucket_id = 'fotolar' and (select public.yonetici_mi()));

-- insert into public.yoneticiler values ('KULLANICI-KIMLIGI');
