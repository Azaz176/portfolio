# What you need to do next

Everything that code could fix is done. What's left needs your accounts, your face, your voice or your decisions.
Work top to bottom: each phase unblocks the next.

**Rule of thumb:** don't send the portfolio link to a client until Phase 1 and Phase 2 are finished.

---

## Phase 1: Make the demos work (about half a day)

A client who clicks a demo that doesn't work will leave. This is the biggest risk right now.

| # | Task | Where | Time |
|---|---|---|---|
| 1.1 | **Move FrontDesk AI off Vercel** to an always-on host (Render, Railway or Fly). Its live voice calls need a server that stays running and supports WebSockets, which Vercel can't do. Follow `frontdesk-ai/frontdesk-ai/DEPLOYMENT.md`. | Render dashboard | 1-2 h |
| 1.2 | **Test FrontDesk end to end**: open `/demo`, click "Call Ava", allow the microphone, book an appointment, then check the calendar and `/dashboard`. Use headphones. | Browser | 15 min |
| 1.3 | **Redeploy Lead Responder.** I changed the public contact in `lead-responder-project/web/src/config.ts` from a corporate email to your Gmail; it only goes live once you redeploy. | Vercel or Render | 20 min |
| 1.4 | **Test Lead Responder**: click "Watch it work" and let the full 30-second run finish. If it breaks on Vercel (it was built as a Docker app for Render), deploy it with the existing `render.yaml`. | Browser | 15 min |
| 1.5 | **Check NexusAI**: open the Ops Agent, approve a refund, request changes on an email, then approve. Check the "Watch a recorded run" button on the Workflow page. | Browser | 15 min |
| 1.6 | **Set an AWS Budgets alert** (for example $20/month) on the account the demos use. The demos are public, so anyone can run them on your AWS bill. | AWS console | 10 min |
| 1.7 | **Test all three links** in a private browser window, on your phone and your laptop. | Devices | 15 min |

**Done when:** all three demos work for a stranger on a phone.

---

## Phase 2: Finish and publish the portfolio (about 1-2 hours)

All text and links live in one file: `src/content/site.ts`.

| # | Task | How |
|---|---|---|
| 2.1 | **Add the three demo URLs.** | In `site.ts`, fill `links.demo` for each project. An empty value hides the button. |
| 2.2 | **Add a booking link.** Cal.com has a free plan. | Set `profile.bookingUrl`. The main button then becomes "Book a free 20-min call". |
| 2.3 | **Add a photo.** | Save a square photo as `public/photo.jpg`, set `profile.photo` to `"/photo.jpg"`. It appears in the hero and About sections. |
| 2.4 | **Add LinkedIn and GitHub links.** | Set `profile.linkedin` and `profile.github`. Empty values stay hidden. |
| 2.5 | **Add a price signal** (your decision). Clients filter on budget early. Example: "Pilots from $X". | Add it to the "Fixed-scope pilot" step (`engagement`) or a FAQ answer. |
| 2.6 | **Check every FAQ answer is true for how you work.** I wrote them from your demo guides, but you know your process. Pay attention to "How long does it take" and "Is my customers' data safe". | `faq` in `site.ts` |
| 2.7 | **Deploy the site.** Push the `portfolio/` folder to GitHub, import it at vercel.com/new (free plan is fine, it's static). | Vercel |
| 2.8 | **Set `NEXT_PUBLIC_SITE_URL`** in Vercel to your final address. Preview images, the sitemap and canonical links depend on it. | Vercel, Settings, Environment Variables |
| 2.9 | **Test the link preview**: paste the URL into a WhatsApp or LinkedIn message to yourself. Check the title, description and image. Do the same for a case-study URL. | Phone |
| 2.10 | **Optional: a custom domain** (for example `azazali.dev`). | Vercel, Settings, Domains |

**Done when:** the live site shows "Try the live demo" on all three projects and the preview card looks right.

---

## Phase 3: Add proof (this week)

Demos are good. A short video of each one is better, because many clients won't click a demo but will watch 2 minutes.

| # | Task | Notes |
|---|---|---|
| 3.1 | **Record 3 Loom videos** (about 2 minutes each) using `docs/loom-scripts.md`. | Use headphones, a clean browser, no `.env` or AWS console on screen. |
| 3.2 | **Add each video link** to `links.video` in `site.ts`. | |
| 3.3 | **Optional: make the project repos public** and add links to `links.code`. | Before you do, check no `.env`, keys or `dev.log` files are committed. The `.gitignore` files exclude `.env`, but verify. Rotate any AWS key you ever pasted anywhere. |
| 3.4 | **Reply to the clients already waiting on you**, using the templates from the earlier plan, with the portfolio link. | Don't wait for the upgrades below. |

---

## Phase 4: Win the first project (weeks 2-4)

These are the upgrades that move you from "impressive demos" to "hired".

| # | Task | Why it matters |
|---|---|---|
| 4.1 | **Give FrontDesk a real phone number** (Twilio) and book into Google Calendar. | The first question every voice-agent client asks is "can it answer my real phone number?" |
| 4.2 | **Have 2-3 other people write 20 enquiries each, in their own words**, then rerun the Lead Responder evaluation. Publish the new score honestly, even if it's below 100%. | Right now you wrote both the tests and the rules. An outside test set is far more credible. |
| 4.3 | **Offer 1-2 fixed-price pilots** to people in your referral network, running in "approve before send" mode. | This gets you real numbers and a testimonial. Once you have one, put it at the top of the home page. |
| 4.4 | **Build one new project**: a support agent that answers from a company's own documents (RAG), with retrieval evaluation. | The most common thing clients ask for, and you don't have it yet. |
| 4.5 | **Ask referrers a specific question**: "Do you know anyone who misses calls or is slow to reply to leads?" | A specific ask gets more introductions than "any work?". |

---

## Ongoing: when a client replies

1. Reply within a day. Send the portfolio link and the one project closest to their problem.
2. Offer to record a 3-minute video of an agent handling one of their real customer questions.
3. Be honest about what's simulated in the demos and what a real project would connect.
4. Send a fixed-scope quote after the 20-minute call. Don't quote by the hour.

---

## Things you must never do

- Never invent metrics, clients or testimonials. Every number on the site comes from your own tests and cost logs, and is labelled as demo results.
- Never commit `.env` files or API keys. Never paste AWS keys into the site or its environment variables (the site needs none).
- Never describe a demo as a client deployment. The site says "demo project", and so should you.

---

## Quick reference

| What | Where |
|---|---|
| All site text, numbers and links | `portfolio/src/content/site.ts` |
| Run locally | `cd portfolio`, then `npm run dev` (opens at `localhost:3000`) |
| Check before deploying | `npm run lint` and `npm run build` |
| Video scripts | `portfolio/docs/loom-scripts.md` |
| Edit/deploy guide | `portfolio/README.md` |
| FrontDesk deployment | `frontdesk-ai/frontdesk-ai/DEPLOYMENT.md` |
| Lead Responder deployment | `lead-responder-project/docs/03-setup-and-deployment.md` |
| NexusAI deployment | `nexus-ai/DEPLOYMENT.md` |
| Reusable AI assistant prompt | `portfolio/docs/SYSTEM-PROMPT.md` |
