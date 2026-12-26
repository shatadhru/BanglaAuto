-- ============================================================
-- নিরাপত্তা নোট (Security Note - 20261226_auth_security_rbac.sql):
-- ১. প্রতিটি টেবিলে RLS (Row Level Security) বাধ্যতামূলকভাবে চালু।
-- ২. public.is_admin() security definer ফাংশন দিয়ে RLS infinite
--    recursion বন্ধ করা হয়েছে।
-- ৩. ব্যাকআপ কোড ও আইপি শুধু SHA-256 হ্যাশ হিসেবে সেভ হয়।
-- ============================================================

create extension if not exists vector with schema extensions;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  role text not null default 'user' check (role in ('user', 'admin')),
  is_suspended boolean not null default false,
  is_locked boolean not null default false,
  credit_balance integer not null default 1000,
  plan_tier text not null default 'fast' check (plan_tier in ('fast', 'smart', 'pro', 'byok')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_admin()
returns boolean language sql security definer stable set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

drop policy if exists "users_read_own_profile" on public.profiles;
create policy "users_read_own_profile" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "admins_read_all_profiles" on public.profiles;
create policy "admins_read_all_profiles" on public.profiles
  for select using (public.is_admin());

create or replace function public.handle_new_user_profile()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''), coalesce(new.email, ''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row execute function public.handle_new_user_profile();

create table if not exists public.user_passkeys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  credential_id text not null unique,
  public_key text not null,
  counter bigint not null default 0,
  device_name text not null default 'My Device',
  created_at timestamptz not null default now()
);

alter table public.user_passkeys enable row level security;
drop policy if exists "users_manage_own_passkeys" on public.user_passkeys;
create policy "users_manage_own_passkeys" on public.user_passkeys
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.login_audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  event_type text not null,
  ip_hash text not null,
  user_agent text not null default '',
  risk_level text not null default 'low' check (risk_level in ('low', 'medium', 'high')),
  created_at timestamptz not null default now()
);

alter table public.login_audit_logs enable row level security;
drop policy if exists "users_read_own_audit_logs" on public.login_audit_logs;
create policy "users_read_own_audit_logs" on public.login_audit_logs
  for select using (auth.uid() = user_id);

create table if not exists public.trusted_devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_hash text not null,
  device_label text not null default 'Browser',
  last_seen_at timestamptz not null default now(),
  unique (user_id, device_hash)
);

alter table public.trusted_devices enable row level security;
drop policy if exists "users_manage_own_devices" on public.trusted_devices;
create policy "users_manage_own_devices" on public.trusted_devices
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.backup_codes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  code_hash text not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.backup_codes enable row level security;
drop policy if exists "users_read_own_backup_codes" on public.backup_codes;
create policy "users_read_own_backup_codes" on public.backup_codes
  for select using (auth.uid() = user_id);

-- least-privilege টেবিল পারমিশন (anon বন্ধ, authenticated সীমিত, service_role সার্ভারের জন্য)
revoke all on table public.profiles, public.user_passkeys, public.login_audit_logs, public.trusted_devices, public.backup_codes from anon, authenticated;
grant select on table public.profiles, public.backup_codes, public.login_audit_logs to authenticated;
grant select, insert, update, delete on table public.user_passkeys, public.trusted_devices to authenticated;
grant select, insert, update, delete on table public.profiles, public.user_passkeys, public.login_audit_logs, public.trusted_devices, public.backup_codes to service_role;
