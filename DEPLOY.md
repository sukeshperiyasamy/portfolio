# Deploying to Vercel

The site is a standard Next.js app. Vercel detects it and needs no extra settings.
Nothing has been deployed yet; these are the steps to do it yourself.

## Before you start

1. Check that the site builds on your machine:

   ```bash
   npm install
   npm run build
   ```

2. Read the list of hidden TODOs that the build prints. Hidden items are simply left off the site, so you can deploy with them open.
3. Optional but recommended: add `assets/og/og.png` (1200 x 630) so shared links show a preview image, and `assets/photo/profile.jpg` for the home page.

## What goes into the repository

`.gitignore` keeps these out of Git, so they never reach GitHub or Vercel:

- `resume/Sukesh_Periyasamy_Master_Resume.pdf` and `resume/role-specific/` (they contain your phone number)
- `node_modules/`, `.next/`, `.env*` files, and the copies in `public/assets/` and `public/resume/`

Everything else in this folder is committed. That includes `content/` and `docs/`, which hold your TODO notes and the unpublished research entry as source text. They are not shown on the site, but anyone can read them if the repository is public. **Create the GitHub repository as Private.**

## 1. Put the project on GitHub

Run these in this folder (the one that contains `package.json`):

```bash
git init
git add .
git status
```

Look at the `git status` list and confirm that no file under `resume/` appears except `README.md` and `Sukesh_Periyasamy_Master_Resume_Public.pdf`. Then:

```bash
git commit -m "Portfolio site"
git branch -M main
```

On GitHub, create a new **Private** repository with no README, then connect and push (replace the address with yours):

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## 2. Import the repository into Vercel

1. Sign in at https://vercel.com with your GitHub account.
2. Choose **Add New > Project**.
3. Find the repository in the list and choose **Import**. If it is not listed, choose **Adjust GitHub App Permissions** and give Vercel access to it.
4. Leave the settings as detected:
   - Framework Preset: **Next.js**
   - Root Directory: `./`
   - Build Command: `npm run build` (default)
   - Output Directory: default
   - Install Command: default
5. Environment variables: none are needed for the first deploy.
6. Choose **Deploy**.

When it finishes you get an address like `your-project.vercel.app`. Canonical links, share tags and the sitemap use that address automatically.

Every later `git push` to `main` deploys again. Pushes to other branches get their own preview address.

## 3. Check the live site

- Open each page: `/`, `/projects`, one case study, `/journey`, `/resume`, `/contact`.
- Open `/sitemap.xml` and `/robots.txt` and confirm they show the live address, not `localhost`.
- On `/resume`, download the PDF and confirm it is the public version with no phone number.
- Send the contact form once to confirm it opens your email app.
- Paste the address into LinkedIn's Post Inspector to check the share preview (needs `assets/og/og.png`).

## 4. Attach a custom domain later

1. Buy the domain from any registrar.
2. In Vercel, open the project and go to **Settings > Domains**.
3. Enter the domain (for example `yourname.com`) and choose **Add**. Add `www.yourname.com` as well and let Vercel redirect one to the other.
4. Vercel shows the DNS records to create. At your registrar's DNS settings, add them exactly as shown. Usually this is:
   - an **A** record for the root domain (`@`) pointing to the IP address Vercel gives you
   - a **CNAME** record for `www` pointing to the target Vercel gives you
5. Wait for the domain to show **Valid Configuration** in Vercel. This can take from a few minutes to a day. HTTPS is set up automatically.
6. Tell the site its new address. In **Settings > Environment Variables**, add:
   - Name: `NEXT_PUBLIC_SITE_URL`
   - Value: `https://yourname.com` (no trailing slash)
   - Environment: Production
7. Go to **Deployments**, open the latest one and choose **Redeploy** so the sitemap and share tags pick up the new address.

## Updating the site

- Text: edit the files in `content/`, commit and push.
- Images: add files to `assets/` (see `assets/README.md`), commit and push.
- Resume: replace `resume/Sukesh_Periyasamy_Master_Resume_Public.pdf` with a file of the same name, commit and push.
