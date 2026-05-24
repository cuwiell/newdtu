create table product_images (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade,
  image_url text not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
