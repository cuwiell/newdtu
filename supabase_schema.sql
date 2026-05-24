-- Enable RLS and create tables
create table categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

create table products (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references categories(id),
  name text not null,
  slug text unique not null,
  brand text,
  price decimal,
  image_url text,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

create table news (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  content text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

create table admin_users (
  id uuid primary key references auth.users(id),
  email text unique not null
);
