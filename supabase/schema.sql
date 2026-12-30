-- StockMaster PostgreSQL (Supabase) Veritabanı Şeması
-- Supabase Dashboard > SQL Editor bölümünde tek seferde çalıştırın.

create table if not exists super_admins (
  id text primary key,
  name text not null,
  username text unique not null,
  password text not null,
  created_at timestamptz default now()
);

create table if not exists system_settings (
  id int primary key default 1,
  bank_iban text not null default '',
  bank_name text not null default '',
  bank_account_holder text not null default '',
  updated_at timestamptz default now()
);

create table if not exists companies (
  id text primary key,
  name text not null,
  tax_office text default '',
  tax_number text default '',
  plan text not null default 'monthly',
  plan_expiry date not null,
  status text not null default 'active',
  owner_email text unique not null,
  owner_password text not null,
  created_at timestamptz default now()
);

create table if not exists payment_requests (
  id bigint primary key,
  company_id text not null references companies(id) on delete cascade,
  plan text not null,
  method text not null default 'bank',
  status text not null default 'pending',
  date date not null default current_date,
  created_at timestamptz default now()
);

create table if not exists units (
  id bigint primary key,
  company_id text not null references companies(id) on delete cascade,
  name text not null,
  manager_id text,
  created_at timestamptz default now()
);

create table if not exists personnel (
  id text primary key,
  company_id text references companies(id) on delete cascade,
  unit_id bigint references units(id) on delete set null,
  name text not null,
  username text unique not null,
  password text not null,
  status text not null default 'active',
  created_at timestamptz default now()
);

create table if not exists products (
  id bigint primary key,
  company_id text not null references companies(id) on delete cascade,
  unit_id bigint references units(id) on delete set null,
  name text not null,
  category text default '',
  stock int not null default 0,
  min_stock int not null default 0,
  created_at timestamptz default now()
);

create table if not exists stock_movements (
  id bigint primary key,
  product_id bigint references products(id) on delete cascade,
  type text not null check (type in ('in', 'out', 'init')),
  quantity int not null default 0,
  personnel_id text,
  note text default '',
  date date not null default current_date,
  created_at timestamptz default now()
);

create table if not exists system_logs (
  id bigint primary key,
  type text not null default 'info',
  title text not null,
  body text default '',
  date date not null default current_date,
  created_at timestamptz default now()
);

create table if not exists notifications (
  id bigint primary key,
  user_id text,
  product_id bigint references products(id) on delete set null,
  title text not null,
  body text not null,
  read boolean not null default false,
  date date not null default current_date,
  created_at timestamptz default now()
);

create table if not exists support_tickets (
  id bigint primary key,
  company_id text references companies(id) on delete cascade,
  owner_name text not null,
  title text not null,
  status text not null default 'open',
  date date not null default current_date,
  messages jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

-- Başlangıç (seed) kayıtları
insert into super_admins (id, name, username, password)
values ('sa1', 'Sistem Yöneticisi', 'admin', '123')
on conflict (id) do nothing;

insert into system_settings (id, bank_iban, bank_name, bank_account_holder)
values (1, 'TR00 0000 0000 0000 0000 0000 00', 'Ziraat Bankası', 'StockMaster Yazılım A.Ş.')
on conflict (id) do nothing;

insert into companies (id, name, tax_office, tax_number, plan, plan_expiry, status, owner_email, owner_password)
values ('comp1', 'Demir Teknoloji A.Ş.', 'Ataşehir', '1234567890', 'monthly', '2026-05-10', 'active', 'ozgur@test.com', '123')
on conflict (id) do nothing;
