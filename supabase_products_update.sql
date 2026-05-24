-- Drop old product table and create new one
drop table if exists products;

create table products (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references categories(id),
  name text not null,
  slug text unique not null,
  part_no text,
  description text,
  stock int default 0,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
