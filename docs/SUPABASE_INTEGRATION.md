# How to Integrate Adivyon with Supabase

Follow these steps to connect your app to Supabase so login, client portal, and billing work.

---

## Step 1: Create a Supabase project

1. Go to **[supabase.com](https://supabase.com)** and sign in (or create an account).
2. Click **New project**.
3. Fill in:
   - **Name** (e.g. `adivyon`)
   - **Database password** (save it somewhere safe)
   - **Region** (choose nearest to you)
4. Click **Create new project** and wait until it’s ready.

---

## Step 2: Create the `profiles` table (if needed)

The billing migration expects a `profiles` table. Create it first:

1. In Supabase Dashboard, open your project.
2. Go to **SQL Editor** → **New query**.
3. Paste and run:

```sql
CREATE TABLE IF NOT EXISTS profiles (
  id uuid REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name text,
  role text DEFAULT 'client',
  business_name text,
  business_logo_url text,
  business_address text
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);
```

4. Click **Run**.

---

## Step 3: Run the billing migration

1. Stay in **SQL Editor** → **New query**.
2. Open `web/supabase/migrations/001_billing_schema.sql` in your project and copy **all** its contents.
3. Paste into the SQL Editor and click **Run**.
4. You should see success. This creates `customers`, `invoices`, `invoice_items` and adds columns to `profiles`.

---

## Step 4: Get your API keys

1. In Supabase Dashboard go to **Project Settings** (gear icon) → **API**.
2. Copy:
   - **Project URL**
   - **anon public** (under "Project API keys")
   - **service_role** (under "Project API keys") — keep this secret; only use on the server.

---

## Step 5: Add environment variables in your app

1. In your project, go to the `web` folder.
2. Create a file named **`.env.local`** (if it doesn’t exist).
3. Add (replace with your real values):

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

- `NEXT_PUBLIC_SUPABASE_URL` = Project URL from Step 4  
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon public key  
- `SUPABASE_SERVICE_ROLE_KEY` = service_role key (needed for Admin “Create client account”)

4. Save the file. **Do not** commit `.env.local` to Git (it should be in `.gitignore`).

---

## Step 6: Create your first admin user

1. In Supabase Dashboard go to **Authentication** → **Users**.
2. Click **Add user** → **Create new user**.
3. Enter an **Email** and **Password** (min 6 characters). Click **Create user**.
4. Go to **Table Editor** → **profiles**.
5. You should see a row for the new user (if you have a trigger), or click **Insert row**:
   - **id**: copy the user’s UUID from Authentication → Users (click the user to see it).
   - **full_name**: your name.
   - **role**: `admin`.
6. Save.

---

## Step 7: Run the app and log in

1. In a terminal, from the `web` folder run:

```bash
npm run dev
```

2. Open **http://localhost:3000** in your browser.
3. Go to **http://localhost:3000/login**.
4. Sign in with the email and password you used in Step 6.
5. You should be redirected to the **Admin** panel (because `role = admin`).
6. From Admin you can **Create client account** to add a client. That client can then log in at `/login` and see the **Client Portal** (Overview, Billing, Business).

---

## Summary checklist

| Step | What to do |
|------|------------|
| 1 | Create Supabase project at supabase.com |
| 2 | Run SQL to create `profiles` table |
| 3 | Run `001_billing_schema.sql` in SQL Editor |
| 4 | Copy Project URL, anon key, service_role key from Settings → API |
| 5 | Create `web/.env.local` with the three variables |
| 6 | Create a user in Auth and set `profiles.role = 'admin'` for that user |
| 7 | Run `npm run dev` and log in at `/login` |

---

## Troubleshooting

- **“Invalid API key” or login fails**  
  Check that `.env.local` has the correct URL and anon key, and restart the dev server (`npm run dev`).

- **“profiles does not exist”**  
  Run the `profiles` SQL from Step 2, then run the billing migration again.

- **“relation does not exist” for customers/invoices**  
  Run the full `001_billing_schema.sql` in SQL Editor.

- **Admin can’t create client accounts**  
  Add `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` and restart the dev server.
