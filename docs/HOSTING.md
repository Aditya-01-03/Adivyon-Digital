# Steps to Host Adivyon Digital

You need to host two things: **Supabase** (database + auth) and the **Next.js app** (website + portal). Supabase is already cloud-hosted; you only need to deploy the Next.js app (e.g. on Vercel).

---

## Part 1: Supabase (Database & Auth)

### 1. Create a Supabase project (if you don’t have one)

1. Go to [supabase.com](https://supabase.com) and sign in.
2. Click **New project**.
3. Choose organization, set **Name** (e.g. `adivyon`), **Database password**, and **Region**.
4. Wait for the project to be ready.

### 2. Run the database migration

1. In the Supabase Dashboard, open your project.
2. Go to **SQL Editor**.
3. Click **New query**.
4. Copy the full contents of `supabase/migrations/001_billing_schema.sql` from this repo and paste into the editor.
5. Click **Run** (or press Ctrl+Enter).
6. Confirm there are no errors. This creates `customers`, `invoices`, `invoice_items` and adds business fields to `profiles`.

### 3. Ensure `profiles` exists

The migration adds columns to `profiles`. If you get an error that `profiles` does not exist:

1. In **SQL Editor**, run:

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

CREATE POLICY "Service role can manage profiles" ON profiles
  FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');
```

2. Then run `001_billing_schema.sql` again (or only the parts that create `customers`, `invoices`, `invoice_items` and RLS).

### 4. Get your Supabase keys

1. In the project, go to **Project Settings** (gear icon) → **API**.
2. Note:
   - **Project URL** → use as `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → use as `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → use as `SUPABASE_SERVICE_ROLE_KEY` (only on the server; needed for Admin “Create client account”)

---

## Part 2: Deploy the Next.js app (e.g. Vercel)

### 1. Push code to GitHub

1. Create a new repository on GitHub (e.g. `adivyon-digital`).
2. In your project folder (`Adivyon` or `web`), run:

```bash
cd c:\Users\ADITYA\Desktop\Adivyon
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

(Replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name.)

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (GitHub is easiest).
2. Click **Add New** → **Project**.
3. Import your GitHub repository. If the app lives in a **subfolder** (`web`), set **Root Directory** to `web`.
4. Before deploying, open **Environment Variables** and add:

| Name | Value | Environment |
|------|--------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL | Production, Preview, Development |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key | Production, Preview, Development |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service_role key | Production, Preview (optional for Development) |

5. Click **Deploy**. Vercel will run `npm run build` and then host the app.

### 3. Get your live URL

- After deploy, you’ll get a URL like `https://your-project.vercel.app`.
- Use this for the website and client portal (e.g. `https://your-project.vercel.app/login`).

### 4. (Optional) Custom domain

1. In the Vercel project, go to **Settings** → **Domains**.
2. Add your domain (e.g. `adivyondigital.com`) and follow the DNS instructions.
3. After DNS propagates, the app will be available on your domain.

### 5. Supabase Auth redirect URLs

So login works on your hosted URL:

1. Supabase Dashboard → **Authentication** → **URL Configuration**.
2. Add your site URL(s) to **Redirect URLs**, e.g.:
   - `https://your-project.vercel.app/**`
   - `https://adivyondigital.com/**` (if you use a custom domain)
3. Set **Site URL** to your main app URL (e.g. `https://your-project.vercel.app`).

---

## Part 3: Create first Admin and test Client

1. In Supabase → **Authentication** → **Users** → **Add user** → create a user with email and password.
2. In **Table Editor** → `profiles` → find that user’s row (or add one with the same `id` as the user) and set `role` = `admin`, `full_name` = your name.
3. Log in at `https://your-project.vercel.app/login` with that user → you should be redirected to **Admin**.
4. From Admin, use **Create client account** to add a test client. Log out and log in as that client to test the portal and billing.

---

## Summary checklist

- [ ] Supabase project created
- [ ] Migration `001_billing_schema.sql` run (and `profiles` created if needed)
- [ ] Code pushed to GitHub
- [ ] Vercel project created, root directory set to `web` if needed
- [ ] Env vars set on Vercel: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Redirect URLs updated in Supabase Auth
- [ ] First admin user created in Supabase and `profiles.role` = `admin`
- [ ] Test login and “Create client account” on the live URL

---

## Other hosting options

- **Netlify**: Similar to Vercel; connect the repo, set root to `web`, add env vars, use the Next.js runtime.
- **Railway / Render / Fly.io**: Build with `npm run build`, start with `npm run start`; set env vars in their dashboard and point domain if needed.
