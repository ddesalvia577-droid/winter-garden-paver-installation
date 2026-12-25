create table if not exists leads (
  id uuid primary key,
  reference text not null unique,
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text not null,
  zip text not null,
  neighborhood text not null default '',
  project_type text not null,
  sqft integer,
  timeline text not null default '',
  notes text not null default '',
  source_page text not null default '',
  estimator_summary text not null default '',
  ip_hash text not null default ''
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_ip_hash_created_idx on leads (ip_hash, created_at desc);
