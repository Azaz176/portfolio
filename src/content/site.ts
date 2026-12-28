/**
 * All portfolio copy and links live here. Edit this file, not the components.
 *
 * Links: leave a value as "" to hide that button.
 *
 * Numbers: every figure below comes from the project's own tests and docs.
 * Only change them when you re-measure.
 */

export const profile = {
  name: "Azaz Ali",
  role: "AI Agent Engineer",
  email: "aliazaz7296@gmail.com",
  // Optional. Paste a Calendly / Cal.com link to turn the main button into "Book a call".
  bookingUrl: "https://cal.com/azaz-kufwts/20-minute-intro-call",
  // Optional. Leave "" to hide. Put a photo at public/photo.jpg and set photo: "/photo.jpg".
  photo: "/photo.jpg",
  linkedin: "https://www.linkedin.com/in/azaz-ali-8541a5241/",
  github: "https://github.com/Azaz176",
  // Public URL of this site (used for link previews, sitemap and canonical URLs).
  // On Vercel it falls back to the production domain automatically.
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  headline: "AI agents that answer your customers, qualify leads and book appointments.",
  intro:
    "Voice and chat agents that reply in seconds, book straight into your calendar and hand anything sensitive to your team. Tested before they ever talk to a customer.",
  niche:
    "I build voice and chat agents for service businesses and support teams. They reply in seconds, book straight into your calendar and hand anything sensitive to a human.",
  audience: ["Clinics & dental", "Salons & spas", "Home services", "Real estate", "Support teams", "Agencies"],
  bio: [
    "I'm Azaz Ali, an AI engineer focused on agents that do real work: answering calls, qualifying leads, booking appointments and running support workflows with human approval.",
    "Every agent I build is tested on realistic conversations, has safety rules built into the code rather than left to the AI, and tracks its own cost, so you know how it behaves before it talks to your customers.",
  ],
  facts: [
    { label: "Focus", value: "Voice, chat and workflow agents" },
    { label: "Best fit", value: "Service businesses, support teams, agencies" },
    { label: "Delivery", value: "Fixed-scope pilots, documented handover" },
    { label: "Start with", value: "A free 20-minute call" },
  ],
};

export const heroStats = [
  { value: "~1 s", label: "to reply to a new lead" },
  { value: "~2 s", label: "for the voice agent to answer a call" },
  { value: "33/33", label: "test lead conversations handled correctly" },
  { value: "1–2¢", label: "estimated AI cost per lead conversation" },
];

export const faq = [
  {
    q: "Will it sound robotic?",
    a: "No. It's a real-time voice model, not a phone menu: it speaks in short, natural sentences and callers can interrupt it like they would a person. Before anything goes live, you listen to test calls and approve the voice, wording and rules.",
  },
  {
    q: "What if it gets something wrong?",
    a: "It only answers from information you give it. If it doesn't know, it says so, takes a message and flags the question for you. Chat and email agents start in approve-before-send mode, so your team checks replies before customers see them. For voice, you review test calls and every transcript before go-live.",
  },
  {
    q: "Can it connect to my calendar, CRM or phone line?",
    a: "That's the plan for a real project. My demos use simulated calendars and CRMs so they never touch anyone's real data; in your project the agent connects to the tools you already use. On our first call I'll confirm exactly what's possible with your setup.",
  },
  {
    q: "Is my customers' data safe?",
    a: "I build on AWS Bedrock, which can run inside your own AWS account. We agree up front what data the agent can see, and I design agents so they don't ask for things like card numbers or medical records.",
  },
  {
    q: "How long does it take, and what does it cost?",
    a: "A focused agent usually takes a few weeks, depending on how many systems it connects to. After a 20-minute call I send a fixed-scope quote, so you know the price and the finish line before we start.",
  },
  {
    q: "Do I need to be technical?",
    a: "No. I handle the setup. Your part is explaining how your business works and approving the wording. I leave you plain-language notes on how to run it.",
  },
  {
    q: "I already have a chatbot. Can you improve it?",
    a: "Yes. I can test it on realistic conversations, add safety rules and cost limits, and show you where it fails before your customers do.",
  },
];

export const services = [
  {
    title: "Voice agents",
    text: "AI receptionists that answer calls, book appointments, take messages and alert your team to emergencies.",
  },
  {
    title: "Chat & lead-response agents",
    text: "Replies to every enquiry in seconds, qualifies the lead, scores it and books the meeting.",
  },
  {
    title: "Support & ops agents",
    text: "Agents that take real actions (refunds, emails, CRM updates) with human approval for anything risky.",
  },
  {
    title: "Fix an agent you already have",
    text: "I test your existing chatbot or agent on realistic conversations, add safety rules and cost limits, and show you where it fails.",
  },
];

export type ProjectLinks = {
  /** Live demo URL */
  demo: string;
  /** Loom / YouTube walkthrough URL */
  video: string;
  /** Public GitHub repo URL */
  code: string;
};

export type Project = {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  summary: string;
  bestFor: string;
  metric: { value: string; label: string };
  problem: string;
  solution: string;
  howItWorks: string[];
  results: { value: string; label: string }[];
  resultsNote: string;
  simulated: string;
  useCases: string[];
  stack: string[];
  links: ProjectLinks;
  visual: "call" | "lead" | "approval";
};

export const projects: Project[] = [
  {
    id: "frontdesk",
    badge: "Flagship · Voice + chat",
    name: "FrontDesk AI",
    tagline: "An AI receptionist that answers every call and books the appointment.",
    summary: "Answers calls and chat 24/7 and books into a live calendar. Emergencies go straight to staff.",
    metric: { value: "~2 s", label: "to greet the caller" },
    bestFor: "Clinics, salons and home-service businesses that miss calls",
    problem:
      "Clinics, salons and home-service companies miss calls after hours and when the front desk is busy. Every missed call can be a lost booking.",
    solution:
      "A voice and chat receptionist that answers 24/7. It books, reschedules and cancels in a live calendar, answers only from the business's own information, sends emergencies to staff and gives the owner a dashboard of every conversation.",
    howItWorks: [
      "Talks like a person on a real phone call. Callers can interrupt it, and see live captions.",
      "The same receptionist works by voice and website chat: it checks availability, books, reschedules, cancels, takes messages and transfers to staff.",
      "Every booking is read back to the caller before it's made, so a misheard name or number gets caught.",
      "Emergency phrases (like a gas smell) alert your team instantly, even if the AI misses them.",
      "When it doesn't know something, it says so, takes a message and flags the question so you can fill the gap.",
    ],
    results: [
      { value: "~2 s", label: "to greet the caller" },
      { value: "6 s", label: "average reply, down from 10.5 s" },
      { value: "8", label: "actions it can take: book, reschedule, cancel, transfer and more" },
      { value: "60", label: "automated checks, including emergency and security tests" },
    ],
    resultsNote: "Measured in testing on the demo environment.",
    simulated:
      "The phone line (the demo uses your browser mic), SMS, staff transfer and the 14-day dashboard history. The businesses are fictional.",
    useCases: ["After-hours call answering", "Appointment booking", "FAQ deflection", "Emergency triage"],
    stack: ["Real-time voice AI", "Claude", "AWS Bedrock"],
    links: { demo: "https://frontdesk-ai-sc1g.onrender.com", video: "", code: "https://github.com/Azaz176/FrontDesk-AI" },
    visual: "call",
  },
  {
    id: "lead-responder",
    badge: "Lead response · Tested",
    name: "Lead Response Agent",
    tagline: "Replies to every inbound lead in about a second, qualifies it and books the viewing.",
    summary: "Replies to every enquiry in seconds, scores the lead and books the viewing. Sensitive questions go to a human.",
    metric: { value: "33/33", label: "test conversations correct" },
    bestFor: "Real estate, mortgage and any team where the first reply wins the deal",
    problem:
      "Leads go cold within hours, and small sales teams can't reply to a web enquiry at 2 AM. Whoever answers first usually wins the deal.",
    solution:
      "An agent that replies instantly, captures budget, timeline and financing, scores the lead hot, warm or cold, offers matching options and books a viewing. Sensitive questions go to a human. Demoed for a real-estate agent.",
    howItWorks: [
      "Understands messy real-world phrasing, like “mid-fours” for a budget or “before school starts” for a timeline.",
      "Prices and availability come only from your own listings and calendar. Any number the AI invents is blocked.",
      "Sensitive questions (like fair housing) go to a human instead of getting an answer.",
      "If the AI is slow or unavailable, a simpler backup keeps replying, with the same safety rules.",
      "Every reply shows the steps behind it, so you can see why it said what it said.",
    ],
    results: [
      { value: "33/33", label: "scripted conversations fully correct (rules-only: 29/33)" },
      { value: "1.06 s", label: "average reply time" },
      { value: "12/12", label: "details caught in hard phrasing, like “mid-fours”" },
      { value: "~1–2¢", label: "estimated AI cost per conversation" },
    ],
    resultsNote:
      "From a 33-conversation evaluation on sample data. I wrote the test cases myself, so an outside-written test set is the next step.",
    simulated: "Listings, calendar and buyers are sample data. Production would connect to your CRM, calendar and SMS provider.",
    useCases: ["Real estate", "Mortgage & insurance", "Solar & home improvement", "Any speed-to-lead team"],
    stack: ["Claude", "AWS Bedrock"],
    links: { demo: "https://lead-response-agent-vkyz.onrender.com", video: "", code: "https://github.com/Azaz176/lead-response-agent" },
    visual: "lead",
  },
  {
    id: "ops-agent",
    badge: "Human approval · Support operations",
    name: "Support Ops Agent",
    tagline: "Agents that take real actions, with a human approving what matters.",
    summary: "Handles refunds and customer emails, but waits for your approval on anything risky.",
    metric: { value: "1–3¢", label: "AI cost per message" },
    bestFor: "Support and operations teams that want automation without losing control",
    problem:
      "Teams want agents that issue refunds and email customers, without losing control or running up surprise costs.",
    solution:
      "A support-ops agent on a sandboxed CRM. Reads run automatically. Refunds follow a policy, and every customer email waits for approval. You can approve it, ask for changes (the agent revises) or deny it. It's part of NexusAI, a lab of six live agents.",
    howItWorks: [
      "Refund rules are fixed: up to $25 is automatic, up to $500 needs your approval, anything more is blocked.",
      "Every customer email waits for you. Approve it, ask for changes and the agent rewrites it, or deny it.",
      "Approvals can't be forged or altered, and this is tested.",
      "A research team of AI agents works in parallel, then a reviewer checks the result before you get an executive brief.",
      "Every run shows how long it took and what it cost.",
    ],
    results: [
      { value: "$0.30 → $0.12", label: "per research report, using a cheaper model for the simpler steps" },
      { value: "1–3¢", label: "AI cost per message to the Ops Agent" },
      { value: "3 tiers", label: "refund rules the agent can't override" },
      { value: "6", label: "live agents, each showing its cost per run" },
    ],
    resultsNote: "Measured November 2026.",
    simulated: "The CRM, customers and orders are sandbox data.",
    useCases: ["Refunds & credits", "Approval-gated customer email", "Document analysis", "Research briefs"],
    stack: ["Claude", "AWS Bedrock"],
    links: { demo: "https://nexus-ai-self-six.vercel.app/agents/ops-agent", video: "", code: "https://github.com/Azaz176/nexus-ai" },
    visual: "approval",
  },
];

export const labAgents = [
  { name: "Smart Chat", text: "An assistant that looks up live information and does exact math instead of guessing." },
  { name: "Document Intelligence", text: "Analyses PDFs, spreadsheets and contracts, cites the section behind each answer and flags risks." },
  { name: "Research Agent", text: "Plans the research, reads real sources and delivers a cited report you can export." },
  { name: "Code Architect", text: "Writes code, runs it safely, and fixes its own errors before showing you." },
  { name: "Multi-Agent Workflow", text: "A team of AI researchers, an analyst and a reviewer working together on one brief." },
  { name: "Ops Agent", text: "Handles support operations with refund limits and human approval." },
];

export const principles = [
  {
    title: "Tested before it talks to customers",
    text: "Scripted test conversations and automated checks, with results reported honestly, including the misses.",
  },
  {
    title: "Safety rules the AI can't talk its way around",
    text: "Read-backs before bookings, emergency safety nets, and no prices or facts the data doesn't contain.",
  },
  {
    title: "Humans approve what matters",
    text: "Approval tiers for risky actions, and an approve-before-send period before anything goes fully automatic.",
  },
  {
    title: "Cost and speed are measured",
    text: "Time and cost tracked on every run, with usage limits and budget alerts from day one.",
  },
  {
    title: "Honest demos",
    text: "Every demo says what's real and what's simulated, so there are no surprises when we connect your systems.",
  },
  {
    title: "Documented handover",
    text: "Plain-language notes on how it works and how to run it, so your team can own it after I'm done.",
  },
];

export const engagement = [
  { step: "20-minute call", text: "You walk me through the workflow. I'll tell you honestly whether an agent is the right fit." },
  { step: "Fixed-scope pilot", text: "One workflow, your data, your tools, a clear price and a clear finish line." },
  { step: "Approve-before-send", text: "The agent drafts and your team approves. We measure accuracy on real conversations." },
  { step: "Go live, monitored", text: "Dashboards, alerts, cost limits and docs. Improve from real data." },
];
