create table services (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- RLS
alter table services enable row level security;
create policy "Public can read services" on services for select using (true);
create policy "Admin can manage services" on services for all to authenticated using (true) with check (true);
