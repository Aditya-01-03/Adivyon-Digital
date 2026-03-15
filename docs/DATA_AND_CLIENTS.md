# Where Data Is Stored & How Clients Use the Portal

## Environment variables

For the app (including admin “Create client account”) you need in `web/.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL` – Supabase project URL  
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` – anon/public key  
- `SUPABASE_SERVICE_ROLE_KEY` – **service role key** (Dashboard → Project Settings → API).  
  Required only for **creating client accounts** from the Admin panel. Keep it server-side only (never expose in the browser).

---

## Where is data stored?

All data is stored in **Supabase** (PostgreSQL in the cloud):

| Data | Table | Who sees it |
|------|--------|-------------|
| User accounts (login) | Supabase **Auth** | Supabase |
| Name, role, business name/logo/address | `profiles` | Each user their own |
| Clients (people you bill) | `customers` | Each portal user their own |
| Invoices (bills) | `invoices` | Each portal user their own |
| Invoice line items | `invoice_items` | Each portal user their own |

- **Supabase project** = one database per project (Dashboard → your project).
- **Row Level Security (RLS)** ensures each logged-in client only sees their own customers and invoices.

---

## How do I add a client (give them access to the portal)?

A **client** = a business you give login access to. They then use the portal to create bills for *their* customers.

**Option A – From Admin panel (you are logged in as Admin)**  
1. Go to **Admin** (log in with an account that has `role = 'admin'` in `profiles`).  
2. Use **Create client account**: enter the client’s **name** and **email**, set a **password** (you’ll share it with them securely).  
3. Click **Create client account**.  
4. Tell the client: “Log in at **/login** with this email and password.”

**Option B – From Supabase Dashboard**  
1. Supabase Dashboard → **Authentication** → **Users** → **Add user**.  
2. Enter **Email** and **Password** → Create user.  
3. In **Table Editor** → `profiles` → find the row with that user’s `id` (or add one) and set `role` = `client`, `full_name` = their name.

After that, the client can log in at **/login** and use **Overview**, **Billing**, and **Business**.

---

## How does each client add their logo and customize their bill?

Each **portal client** (the business that logs in) sets their own branding. They do **not** see other clients’ data.

1. **Log in** at `/login` as that client.
2. Go to **Business** (in the dashboard nav).
3. **Business details**
   - **Business name** – appears at the top of every bill.
   - **Logo URL** – direct link to their logo image (e.g. `https://example.com/logo.png`). This appears on every bill they generate.
   - **Business address** (optional) – shown on the bill.
4. **Save business details.**

When they create a bill (**Billing** → **Create bill**), that bill will automatically use:
- Their **business name**
- Their **logo**
- Their **address** (if set)

So each client gets their **own customized bill** (their logo + business name + their list of customers and line items). You don’t set their logo for them; they set it in **Business** after you give them portal access.

---

## Summary

- **Data** → Stored in **Supabase** (Auth + `profiles`, `customers`, `invoices`, `invoice_items`).
- **Add a client** → Create a user (Admin panel or Supabase Auth) and set `profiles.role = 'client'`; they log in at **/login**.
- **Logo & bill customization** → Each client logs in → **Business** → sets business name, logo URL, address → their bills use that automatically.
