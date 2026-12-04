# CareerFriend.life

A warm, personal, single-page website for Eric's independent career support service.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React.
No database, no auth, no payments. It deploys to Vercel as a fully static site.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
npm run start      # serve the production build
```

## Make it yours (everything lives in one file)

Open **`src/config/site.ts`**:

| What | Where |
| --- | --- |
| Email address | `contact.email` (or env `NEXT_PUBLIC_CONTACT_EMAIL`) |
| Booking link (Calendly, Cal.com, ...) | `contact.bookingUrl` (or env `NEXT_PUBLIC_BOOKING_URL`) |
| LinkedIn | `contact.linkedinUrl` (or env `NEXT_PUBLIC_LINKEDIN_URL`) |
| Site URL, SEO title and description | `url`, `seo` |

**Booking link:** until you set one, every "Let's Have a Chat" button opens a friendly pre-written
email instead, so nothing is ever a dead link. Set it and the buttons open your scheduling page.

**LinkedIn:** hidden everywhere until you add the URL.

**Imagery:** the site intentionally has no photo of Eric. The hero and contact card use the
illustration in `src/components/CozyArt.tsx` (coffee, plants and a sun, with no people in it).

**Copy:** page text lives in the components under `src/components/`. FAQ answers are in `src/config/faqs.ts`.

**Privacy page:** `src/app/privacy/page.tsx` is an honest plain-English starter. Please read it
and adjust it to match how you actually handle information (and have it reviewed if needed).

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
   Vercel detects Next.js automatically, so leave the defaults (build `next build`).
3. (Optional) Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL=https://careerfriend.life`,
   plus `NEXT_PUBLIC_BOOKING_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, and `NEXT_PUBLIC_LINKEDIN_URL`
   if you prefer not to edit the config file.
4. Click **Deploy**.

Prefer the CLI? `npm i -g vercel`, then run `vercel` and later `vercel --prod` in this folder.

## Connect careerfriend.life

1. In Vercel, open the project, then **Settings > Domains**, add `careerfriend.life`, and also
   `www.careerfriend.life`. Choose which one redirects to the other (the apex `careerfriend.life` is recommended as primary).
2. At your domain registrar's DNS settings, add the records Vercel shows you. Typically:
   - **A** record: host `@` pointing to `76.76.21.21`
   - **CNAME** record: host `www` pointing to `cname.vercel-dns.com`

   (Vercel displays the exact values for your project. Use those if they differ.)
   Alternatively, switch the domain's nameservers to Vercel's and it handles DNS for you.
3. Wait for DNS to propagate (minutes to a few hours). Vercel issues the HTTPS certificate automatically.
4. Make sure `NEXT_PUBLIC_SITE_URL` (or `url` in `src/config/site.ts`) is `https://careerfriend.life`
   so the sitemap, canonical URLs, and social previews all use the real domain.

## After launch checklist

- [ ] Set your booking URL and LinkedIn URL
- [ ] Confirm `ericho@careerfriend.life` actually receives mail (or change it)
- [ ] Review the privacy policy text
- [ ] Check the share preview with a link-preview tool (the Open Graph image is generated at `/opengraph-image`)
- [ ] Submit `https://careerfriend.life/sitemap.xml` to Google Search Console

## What's included

- Sticky header with accessible mobile menu (Escape to close, `aria-expanded`, active section highlight)
- Smooth anchor scrolling, gentle scroll animations, full `prefers-reduced-motion` support
- Accessible FAQ accordion (buttons, `aria-expanded`, `aria-controls`, labelled regions)
- SEO: title, description, canonical, Open Graph and Twitter metadata, generated OG image,
  `sitemap.xml`, `robots.txt`, JSON-LD (Person, WebSite, FAQPage)
- Custom favicon (`src/app/icon.svg`) and Apple touch icon
