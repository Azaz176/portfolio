# Azaz Ali: portfolio site

Personal portfolio that turns client replies into calls. Home page: hero, About, Services, Projects, How I work, FAQ
and Contact. Each project opens a full case study at `/projects/<id>`. It's a fully static Next.js site with no
API keys and no running costs.

**Start here:** [`docs/ACTION-PLAN.md`](docs/ACTION-PLAN.md) is the checklist of what's left to do before sharing the
site. [`docs/SYSTEM-PROMPT.md`](docs/SYSTEM-PROMPT.md) is a reusable prompt for an AI assistant. Video scripts are in
[`docs/loom-scripts.md`](docs/loom-scripts.md).

## Edit content

Everything lives in [`src/content/site.ts`](src/content/site.ts): profile, services, case studies, numbers, links.

- **Booking link:** set `profile.bookingUrl` (Calendly or Cal.com) and the main button becomes "Book a free 20-min call".
  Until then it opens an email pre-filled with a short template for the client to complete.
- **Photo and socials:** set `profile.photo` (put the image at `public/photo.jpg`, then `"/photo.jpg"`), `profile.linkedin`
  and `profile.github`. Empty values are hidden. The photo appears in the About section.
- **FAQ, services, stats:** `faq`, `services` and `heroStats` in the same file. Check every FAQ answer is true for how you
  actually work before publishing.
- **Links:** each project has `links: { demo, video, code }`. An empty string hides that button, so check each project
  page before sharing the site.
- **Numbers:** every figure comes from the projects' own tests and cost logs. Only change one after re-measuring.
- **Visuals:** [`src/components/live-call.tsx`](src/components/live-call.tsx) is the animated call in the hero (it
  plays once per loop and shows the full call when the visitor prefers reduced motion).
  [`src/components/project-visual.tsx`](src/components/project-visual.tsx) has the other illustrations and the
  small previews on the project cards, all based on each demo's scripted flow.
- **Design system:** colors, buttons, cards, glows and animations live in
  [`src/app/globals.css`](src/app/globals.css). Custom classes sit in `@layer components`, so Tailwind utilities
  can still override them.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

## Deploy (Vercel)

This site is static, so Vercel's free plan is fine. That's not true for FrontDesk AI's voice demo; see below.

1. Push this folder to a GitHub repo and import it at [vercel.com/new](https://vercel.com/new).
2. Add the environment variable `NEXT_PUBLIC_SITE_URL` = your final URL, e.g. `https://azazali.dev`.
   Link previews (WhatsApp, LinkedIn, email) use it for the share image.
3. Optional: add a custom domain in Vercel → Settings → Domains.

## Before sending the link to anyone

- [ ] Every `demo` link in `site.ts` opens and works in a private window, on phone and laptop.
- [ ] **FrontDesk AI voice works on its live link.** Its voice server needs a long-running host
      (Render, Railway or Fly), not Vercel. See `frontdesk-ai/DEPLOYMENT.md`.
- [ ] Lead Responder: a full "Watch it work" run completes on the live link.
- [ ] Loom videos recorded ([`docs/loom-scripts.md`](docs/loom-scripts.md)) and linked.
- [ ] Paste the site URL into a WhatsApp or LinkedIn message to yourself and check the preview card.
- [ ] AWS Budgets alert set for the Bedrock account the demos use.
