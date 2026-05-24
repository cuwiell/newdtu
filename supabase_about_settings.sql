create table about_settings (
  id int primary key default 1,
  hero_title text,
  who_we_are_title text,
  who_we_are_desc text,
  vision text,
  mission text[]
);

insert into about_settings (id, hero_title, who_we_are_title, who_we_are_desc, vision, mission) 
values (1, 'ABOUT US', 'TRUSTED SPARE PARTS SUPPLIER', 'DARTEK has been operating since 2012...', 'To become the main partner...', array['Providing the best quality...', 'Offering competitive prices...', 'Delivering products...', 'Supporting customers...']);

alter table about_settings enable row level security;
create policy "Public can read about settings" on about_settings for select using (true);
create policy "Admin can manage about settings" on about_settings for all to authenticated using (true) with check (true);
