# ARCOD website — arcod.net

One website at arcod.net (replacing the old arcod.in and arcod.org sites), with an admin panel for photos, videos and events.

**Stack:** Next.js 15 (App Router, TypeScript) · Tailwind CSS v4 · Motion (animations) · Prisma 6 + **Neon Postgres** · **Firebase** Auth, Storage and App Hosting.

---

## How it fits together

| Piece | What it does |
|---|---|
| **Firebase App Hosting** | Runs the Next.js site and admin panel. Deploys automatically on every push to `main`. |
| **Neon (free)** | Database: events, media details (title, caption, album, schedule) and contact-form messages. |
| **Firebase Storage** | The actual photo and video files uploaded from the admin panel. |
| **Firebase Auth** | Admin login. Only users with the `admin` claim can open `/admin` or upload files. |
| **Razorpay** | The Donate button links to ARCOD’s existing Razorpay page (`lib/content.ts → org.razorpay`). |

**How scheduling works:** every photo, video and event has a `status` (Published or Draft) and a `publishAt` time. The public site shows an item only when it is Published **and** `publishAt` has passed. The homepage “Coming up” band shows only published events dated today or later. If there are none, the band hides itself.

**Why Neon stays free:** public pages are cached and refreshed at most every 5 minutes, or straight away when an admin saves. Most visits never touch the database. `/api/health` (for UptimeRobot) also never queries it, so Neon can sleep between visits.

---

## Project map

```
app/(site)/…           Public pages: home, about, programmes, events, gallery, contact, legal
app/admin/login        Admin sign-in
app/admin/(panel)/…    Admin: overview, media library, events, messages
app/admin/actions.ts   All admin create / update / delete actions (each checks admin login)
app/api/auth/session   Turns a Firebase login into a secure session cookie
app/api/health         Health check for UptimeRobot
lib/content.ts         Static text: programmes, board, milestones, awards, partners, reports
lib/data.ts            Public database queries (published + scheduled-time aware)
prisma/schema.prisma   Database tables
public/images, public/reports   Photos, logo and PDF reports
apphosting.yaml        App Hosting config (instances, env vars, secrets)
storage.rules          Who can upload and delete files
```

To change static text, such as a new board member or programme, edit `lib/content.ts` and push.

---

## 1. Run it locally (Windows / PowerShell)

```powershell
cd D:\GS\arcod-web
npm install
copy .env.example .env
# Fill in .env (see steps 2 and 3 for where each value comes from)
npx prisma migrate deploy      # creates the tables in Neon
npm run dev                    # open http://localhost:3000
```

To sign in to `/admin` locally, firebase-admin needs a service-account key:

1. Firebase console → Project settings → Service accounts → **Generate new private key**.
2. Save it as `service-account.json` in the project folder. It is already in `.gitignore`. **Never commit it.**
3. Add `GOOGLE_APPLICATION_CREDENTIALS="./service-account.json"` to `.env`.

---

## 2. Neon (database)

1. Go to neon.tech and create a project named **arcod**. Pick the **AWS Asia Pacific (Singapore)** region, the closest to India.
2. Go to **Dashboard → Connect** and copy two connection strings:
   - With **Connection pooling ON** → this is `DATABASE_URL`.
   - With **Connection pooling OFF** → this is `DIRECT_URL`.

---

## 3. Firebase (on ARCOD’s own Google account)

1. **Create the project:** console.firebase.google.com → **Create project** → name it `arcod-website`.
2. **Upgrade to Blaze:** click **Spark → Upgrade → Blaze** in the bottom-left corner and link a billing account. App Hosting and Storage both need Blaze.
3. **Set a budget alert:** console.cloud.google.com → **Billing → Budgets & alerts → Create budget** → ₹300 a month, with alerts at 50%, 90% and 100%.
4. **Add a web app:** Project settings → **Your apps → Web (</>)**. Copy `apiKey`, `authDomain`, `projectId`, `storageBucket` and `appId` into `.env` and `apphosting.yaml`. These values are public identifiers, not secrets.
5. **Turn on Auth:** Build → Authentication → **Get started → Email/Password → Enable**.
6. **Turn on Storage:** Build → Storage → **Get started**. Pick the **us-central1** region so it falls within the free tier.
7. **Deploy the upload rules:**
   ```powershell
   npm install -g firebase-tools
   firebase login
   firebase use --add            # choose arcod-website
   firebase deploy --only storage
   ```
8. **Create the admin users:**
   1. Go to Authentication → Users → **Add user** and enter, for example, `arcod1988@gmail.com` with a strong password.
   2. Make the account an admin. This uses the service-account key from step 1:
      ```powershell
      $env:GOOGLE_APPLICATION_CREDENTIALS=".\service-account.json"
      npm run set-admin -- arcod1988@gmail.com
      ```
   3. To remove access later: `npm run set-admin -- arcod1988@gmail.com --revoke`.
   4. When you're done, delete `service-account.json` from your computer and delete that key in
      Google Cloud console → IAM → Service accounts → firebase-adminsdk → **Keys**. You can make a new key any time you need it again.

---

## 4. Deploy on Firebase App Hosting

1. Push this project to GitHub, for example `GraySolutions-org/arcod-web`.
2. Store the database secrets in Cloud Secret Manager, never in code:
   ```powershell
   firebase apphosting:secrets:set DATABASE_URL     # paste the pooled Neon URL
   firebase apphosting:secrets:set DIRECT_URL       # paste the direct Neon URL
   ```
   Answer **Yes** when it asks to grant the backend access.
3. In the Firebase console go to **Build → App Hosting → Get started**, connect the GitHub repo and choose branch `main`.
4. From then on, every push to `main` deploys automatically. Each build runs `prisma migrate deploy`, so database changes go live with the code.
5. **If admin login fails in production with “Sign-in failed”:**
   1. Go to Google Cloud console → **IAM**.
   2. Find the App Hosting service account. It looks like `firebase-app-hosting-compute@arcod-website.iam.gserviceaccount.com`.
   3. Add the roles **Firebase Authentication Admin** and **Storage Admin**. The second one is needed for deleting files.

`apphosting.yaml` caps the site at **2 instances** so a traffic spike can’t run up the bill, and scales to **0** when idle.

---

## 5. Connect arcod.net

1. Go to App Hosting → your backend → **Settings → Domains → Add custom domain**. Add `arcod.net`, then add `www.arcod.net` and set it to redirect to `arcod.net`.
2. At the domain registrar, delete the old **A, AAAA and CNAME records for `@` and `www`**, then add the records Firebase shows you. **Don’t touch any MX (email) records.**
3. Wait for DNS to update (usually under an hour, up to 48 hours). Firebase issues the SSL certificate automatically.
4. arcod.in is no longer ARCOD’s. If arcod.org is still owned, add it in App Hosting → Domains with “Redirect to an existing website” → arcod.net.
5. Old page addresses are redirected in `next.config.ts → redirects()`. Add any other old URLs you find there.
6. Add the site to Google Search Console and submit `https://arcod.net/sitemap.xml`.

---

## 6. UptimeRobot

Create these monitors at 5-minute intervals, using an account in ARCOD’s name:

- **Keyword** monitor on `https://arcod.net`, checking that the page contains `ARCOD`.
- **HTTP(S)** monitor on `https://arcod.net/api/health`. This endpoint doesn’t wake the database.

Send the alerts to ARCOD’s office email and the developer’s email.

---

## Using the admin panel (for ARCOD staff)

Go to **arcod.net/admin** and sign in. The first time an admin opens the panel, the website’s
starting content is copied into the database automatically, so everything below can be edited.
Changes appear on the live website within about 5 minutes.

- **Website content** — every section of the site:
  - **Case stories** (Stories page + About page; each story gets its own page, with an optional PDF)
  - **Reports & documents** (annual reports, audited statements, compliance certificates, notes — PDF upload)
  - **Leadership & board** (founder, leadership messages, Governing Body, General Body — photo, name, education, role)
  - **Programmes**, **Homepage programme tabs**, **Milestones**, **Awards**, **Impact numbers**, **Homepage slideshow**
  - In every list: **Add**, **Edit**, **↑ ↓** to change the order, **Hide/Show**, **Delete** (also deletes the uploaded file).
  - Long text: a blank line starts a new paragraph, a line starting with `## ` is a heading, a line starting with `- ` is a bullet.
- **Site text & contact** — address, phone numbers, emails, the email that receives contact-form messages,
  Google Maps links, Razorpay link, social media links, homepage and About page text, registrations list, partners list.
- **Partner logos** — the two scrolling rows of logos on the homepage (Website content → Partner logos).
- **Media library**
  - Choose Photo(s), Video file or YouTube link. You can pick many photos at once.
  - Large photos are shrunk automatically before upload.
  - Leave **Publish on** blank to publish now, or pick a date and time to schedule it.
  - **Feature** puts a photo on the homepage strip, **Hide** takes it off the site, **Delete** removes it with the file.
- **Events**
  - **New event**: title, date, time, venue, summary, full description, cover photo, optional registration link.
  - Published events dated today or later appear on the homepage automatically; each event gets its own page.
- **Messages**
  - Contact-form messages are saved here **and** emailed to the address set in *Site text & contact*.

## Contact-form email (Gmail SMTP)

1. Sign in to **arcod1988@gmail.com** → Google Account → **Security** → turn on **2-Step Verification**.
2. Same page → **App passwords** → name it `ARCOD website` → copy the 16-letter password.
3. Save it as a secret (never in code):  `firebase apphosting:secrets:set SMTP_PASS`  → paste → allow access for the backend.
4. `apphosting.yaml` already lists `SMTP_USER` and `SMTP_PASS`. Redeploy.
Without these, messages are still saved in **Admin → Messages**.

---

## Before launch: please confirm with ARCOD

Each of these is marked `[confirm]` in the code:

- **Impact figures** (Admin → Website content → Impact numbers): the Impact Snapshot gives both 12,500+ and 10,000+ farmers.
- **Sujay** is listed as a Governing Body member, but he isn’t in the annual report’s board list.
- **"Annual Report 2025"** is assumed to be the 2024–25 report.
- **Partner names** shown as `[confirm partner]`.
- **Donation amounts** and the impact text next to them (`components/site/DonateBox.tsx`).
- **Student stories (Kamaraj, Hashini)** include family and health details of students — get written consent from the student/parent before publishing, or hide them in the admin.
- **Privacy, Terms and Refund pages**: ARCOD’s auditor or adviser should review them. Razorpay requires these pages.
