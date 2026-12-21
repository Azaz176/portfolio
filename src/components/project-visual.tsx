import type { Project } from "@/content/site";
import { Check, Phone } from "./icons";
import { LiveCall } from "./live-call";

// Static illustrations based on each demo's own scripted flow.

const LEAD_MESSAGES = [
  "Is the 3-bed on Oak St still available?",
  "We're thinking around 450k, and we need 3 bedrooms",
  "Riverside ideally, we'd love to move within a month",
  "Yes, we're pre-approved!",
];

const LEAD_FACTS = [
  ["Budget", "≤ $450,000"],
  ["Bedrooms", "3"],
  ["Area", "Riverside"],
  ["Move", "Within 1 month"],
  ["Financing", "Pre-approved"],
];

const PIPELINE = ["Enquiry", "Qualified", "Homes offered", "Viewing booked"];

function LeadVisual() {
  return (
    <div className="card gradient-border overflow-hidden">
      <div className="space-y-2 px-4 pt-4">
        {LEAD_MESSAGES.map((m) => (
          <div key={m} className="flex justify-end">
            <p className="max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-indigo-500 to-violet-600 px-3.5 py-2 text-[13px] leading-snug text-white">
              {m}
            </p>
          </div>
        ))}
        <p className="pt-1 text-center text-[11px] text-subtle">Each reply in ~1 s · every step traced</p>
      </div>
      <div className="m-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-subtle">What the agent learned</p>
          <span className="rounded-full border border-warn/30 bg-warn/10 px-2 py-0.5 text-[11px] font-bold text-warn">Hot lead</span>
        </div>
        <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px]">
          {LEAD_FACTS.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-2 border-b border-white/[0.06] pb-1">
              <dt className="text-subtle">{k}</dt>
              <dd className="font-semibold text-fg">{v}</dd>
            </div>
          ))}
        </dl>
        <ol className="mt-3 grid grid-cols-4 gap-1" aria-label="Lead pipeline">
          {PIPELINE.map((s) => (
            <li key={s} className="rounded-md bg-money/10 px-1 py-1 text-center text-[10px] font-semibold leading-tight text-money">
              {s}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const TIERS = [
  { range: "≤ $25", label: "Auto-approved", tone: "border-money/30 bg-money/10 text-money" },
  { range: "≤ $500", label: "Needs you", tone: "border-warn/40 bg-warn/10 text-warn", active: true },
  { range: "> $500", label: "Blocked", tone: "border-danger/30 bg-danger/10 text-danger" },
];

function ApprovalVisual() {
  return (
    <div className="card gradient-border overflow-hidden">
      <div className="border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
        <p className="text-sm font-semibold text-fg">Approval needed</p>
        <p className="text-xs text-subtle">Ops Agent · sandbox CRM</p>
      </div>
      <div className="space-y-3 p-4">
        <div className="rounded-2xl border border-warn/25 bg-warn/[0.07] p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-warn">Refund request</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-fg">$189.00</p>
          <p className="text-[13px] text-muted">Order #10432 · Aurora ANC Headphones · box arrived crushed</p>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {TIERS.map((t) => (
            <div key={t.range} className={`rounded-lg border px-2 py-1.5 text-center ${t.tone} ${t.active ? "ring-2 ring-warn/40" : "opacity-60"}`}>
              <p className="text-[12px] font-bold">{t.range}</p>
              <p className="text-[10px] font-semibold">{t.label}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 text-[12px] font-semibold" aria-hidden>
          <span className="btn-primary py-2">Approve</span>
          <span className="btn-ghost py-2">Request changes</span>
          <span className="btn-ghost py-2 text-danger">Deny</span>
        </div>
        <p className="flex items-center gap-1.5 text-[11px] text-subtle">
          <Check className="h-3 w-3 text-money" /> Signed approval · tamper-tested
        </p>
      </div>
    </div>
  );
}

/** Full-size visual for a case-study page. */
export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  if (kind === "call") return <LiveCall />;
  return (
    <figure className="relative">
      <div aria-hidden className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-indigo-600/25 via-violet-600/10 to-cyan-500/20 blur-3xl" />
      {kind === "lead" ? <LeadVisual /> : <ApprovalVisual />}
      <figcaption className="mt-3 text-center text-[11px] text-subtle">Illustration of the demo flow</figcaption>
    </figure>
  );
}

const WAVE = [0.3, 0.55, 0.8, 0.45, 1, 0.65, 0.9, 0.4, 0.7, 0.95, 0.5, 0.75, 0.35, 0.85, 0.6, 0.45, 0.8, 0.55, 0.3, 0.65];

/** Compact decorative preview for project cards on the home page. */
export function ProjectPreview({ kind }: { kind: Project["visual"] }) {
  if (kind === "call") {
    return (
      <div aria-hidden className="flex h-full flex-col justify-between gap-5">
        <div className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
            <span className="pulse-ring absolute inset-0 rounded-full bg-indigo-500/60" />
            <Phone className="relative h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-fg">Incoming call · 9:42 PM</p>
            <p className="text-xs text-subtle">Answered by AI · office closed</p>
          </div>
        </div>
        <div className="flex h-14 items-center gap-[3px]">
          {WAVE.map((h, i) => (
            <span
              key={i}
              className="wave-bar w-1 flex-1 rounded-full bg-gradient-to-t from-indigo-500 to-cyan-300"
              style={{ height: `${h * 100}%`, animationDelay: `${(i % 7) * 110}ms` }}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-2 text-[12px]">
          <span className="rounded-full border border-money/25 bg-money/10 px-2.5 py-1 font-semibold text-money">✓ Booked Tue 2:30 PM</span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-muted">SMS confirmation sent</span>
        </div>
      </div>
    );
  }
  if (kind === "lead") {
    return (
      <div aria-hidden className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-subtle">New enquiry · 2:04 AM</p>
          <span className="rounded-full border border-warn/30 bg-warn/10 px-2 py-0.5 text-[11px] font-bold text-warn">Hot lead</span>
        </div>
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-indigo-500 to-violet-600 px-3 py-2 text-[12px] leading-snug text-white">
          Around 450k, 3 beds, pre-approved
        </p>
        <div className="grid grid-cols-4 gap-1">
          {["Enquiry", "Qualified", "Offered", "Booked"].map((s) => (
            <span key={s} className="rounded-md bg-money/10 py-1 text-center text-[10px] font-semibold text-money">
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden className="space-y-3">
      <div className="flex items-baseline justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-warn">Refund · needs you</p>
        <p className="text-lg font-semibold tabular-nums text-fg">$189.00</p>
      </div>
      <div className="grid grid-cols-3 gap-1.5 text-[11px] font-semibold">
        <span className="btn-primary py-1.5">Approve</span>
        <span className="btn-ghost py-1.5">Edit</span>
        <span className="btn-ghost py-1.5 text-danger">Deny</span>
      </div>
    </div>
  );
}
