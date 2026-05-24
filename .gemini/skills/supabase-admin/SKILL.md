---
name: supabase-admin
description: Automates Supabase operations for an admin panel. Use this for building auth, performing CRUD operations on products/categories/news, and handling Excel imports.
---

# Supabase Admin Skill

This skill provides procedural knowledge for integrating Supabase into the admin panel.

## Auth & CRUD Operations

Always follow the established pattern for Supabase client usage:

1. Create `lib/supabase.ts` if it doesn't exist:
   ```typescript
   import { createClient } from '@supabase/supabase-js'

   const supabaseUrl = process.env.VITE_SUPABASE_URL!
   const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY!

   export const supabase = createClient(supabaseUrl, supabaseAnonKey)
   ```

2. For CRUD operations, use `supabase.from('table_name')...` pattern.

## Excel Import Feature

Use the `xlsx` library to parse files uploaded by the admin.
1. Read the file into an array of objects.
2. Map the data to the database schema.
3. Use `supabase.from('products').insert(data)` for batch insertion.

## References

- [SCHEMA.md](references/schema.md): Database schema definitions.
- [AUTH.md](references/auth.md): Authentication implementation patterns.
