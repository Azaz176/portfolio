# Loom scripts for the portfolio

Three 2-minute walkthroughs, one per case study. Paste each Loom link into `links.video` in
[`src/content/site.ts`](../src/content/site.ts).

These are trimmed for a **cold viewer** (someone clicking from your portfolio), not a live sales call.
The longer versions live in each project's own guide:
`frontdesk-ai/docs/demo-guide.md`, `lead-responder-project/docs/PITCH_KIT.md`, `nexus-ai/docs/demo-guide.md`.

## Before any recording

- [ ] Headphones and a decent mic. Record at 1440×900 or larger, browser zoom 110–125%.
- [ ] Open the live link 5 minutes early (wakes the server, warms the AI).
- [ ] Do one rehearsal, then reset the demo.
- [ ] Hide bookmarks, other tabs and notifications. No AWS console, `.env` or terminal on screen.
- [ ] Keep it under 2:30. Re-record rather than edit; Loom viewers forgive "um", not boredom.

Every video follows the same shape: **hook → one real flow → behind the scenes → what's simulated → ask.**

---

## 1. FrontDesk AI (2:00)

Screen: `/demo`, dental clinic, demo reset, both panels visible.

| Time | Show | Say |
|---|---|---|
| 0:00 | `/demo`, before clicking | "It's 9 PM and your clinic is closed. Here's what happens when a patient calls." |
| 0:10 | Click **Call Ava**. Say: "Hi, I chipped a tooth, can I get in this week?" Accept a slot, give a name and number. | Don't narrate over the AI. Let it talk. |
| 1:00 | Point at the calendar and SMS panel | "It read the booking back before making it, that's enforced in code, and the calendar and text confirmation updated live." |
| 1:15 | Ask something not in the knowledge base, e.g. "Do you do teeth whitening for kids?" | "It doesn't guess. It offers to take a message, and the question shows up for the owner." |
| 1:30 | Open **Owner dashboard** | "Every call ends up here with AI-written notes and the follow-up task." |
| 1:45 | Back to camera or landing | "This is a demo with a fictional clinic and a browser mic instead of a phone line. For your business I'd connect your real number, calendar and services. Email me and I'll set up a version you can call yourself." |

Alternative hook for home services: HVAC business, "I think I smell gas near my furnace" → safety instruction + emergency ticket.

---

## 2. Lead Response Agent (2:00)

Screen: demo link, desktop, phone + "Behind the scenes" + dashboard visible.

| Time | Show | Say |
|---|---|---|
| 0:00 | Hero bar (~15 hours vs seconds) | "When a buyer messages at 10 PM, most agents reply the next day. By then they've called someone else." |
| 0:10 | Click **▶ Watch it work** | "Here the assistant replies in about a second and asks what you'd ask: budget, area, timing, pre-approval." |
| 0:40 | Point at **Behind the scenes** | "Every reply is traced: safety check, understanding, listing search, calendar check, fact-check. Prices only come from the listings. It blocks any number the AI invents." |
| 1:05 | Buyer taps a time → booking card | "Viewing booked straight into the calendar." |
| 1:15 | "Is it a safe area though?" | "This is a fair-housing question, so it hands it to the agent instead of answering." |
| 1:25 | Dashboard → click a hot lead | "In the morning: who's hot and why, what's booked, what needs you." |
| 1:40 | Eval results (`docs/04-testing-and-evaluation.md` table, or say it) | "I test it on 33 scripted conversations: 33 out of 33 right with AI, 29 with rules only. It's sample data, so for your team I'd connect your CRM, calendar and lead sources. Email me." |

---

## 3. Support Ops Agent, from NexusAI (2:00)

Screen: NexusAI live link.

| Time | Show | Say |
|---|---|---|
| 0:00 | Ops Agent page | "Most businesses don't want an AI that can spend money on its own. Here's one that asks first." |
| 0:10 | Click "Dana Lee: damaged item" | "The agent reads the order and the courier note, then proposes a refund." |
| 0:30 | **Approve** the refund | "Under $25 it would be automatic, over $500 it's blocked. In between, it needs me. Those rules are code, and approvals are signed so they can't be faked." |
| 0:50 | **Request changes** on the email: "warmer, mention VIP, add DANA15" → **Approve** | "Every customer email waits for me. I can send it back and it revises." |
| 1:15 | Open **Metrics** | "And every run shows time, tokens and cost: one to three cents per turn here." |
| 1:30 | Workflow → **Watch a recorded run** | "Same idea at bigger scale: an orchestrator, three parallel researchers, an analyst and a critic. Moving the subagents to a smaller model cut a run from about 30 cents to 12." |
| 1:50 | Landing | "The CRM is sandbox data. Swap it for yours, and this is a support-ops agent. Email me." |
