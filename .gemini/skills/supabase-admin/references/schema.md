# Database Schema

Tables:
- `categories`: id, name, slug, image_url, created_at
- `products`: id, category_id, name, slug, brand, price, image_url, description, created_at
- `news`: id, title, content, image_url, created_at
- `admin_users`: id (ref auth.users), email
