import type { Metadata } from "next";
import Image from "next/image";
import { CtaIcon, Footer, Nav, cta, ctaProps, mailto } from "@/components/site-chrome";
import { LiveCall } from "@/components/live-call";
import { ProjectSummary } from "@/components/project-summary";
import { Reveal } from "@/components/reveal";
import { SpotlightGroup } from "@/components/spotlight";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Eye,
  Flask,
  Gauge,
  MessageSquare,
  Phone,
  ShieldCheck,
  UserCheck,
  Wrench,
} from "@/components/icons";
import { engagement, faq, heroStats, principles, profile, projects, services } from "@/content/site";
import { displaySerif } from "./fonts";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const serviceIcons = [Phone, MessageSquare, ShieldCheck, Wrench];
const principleIcons = [Flask, ShieldCheck, UserCheck, Gauge, Eye, BookOpen];

function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="text-gradient-soft mt-3 pb-1 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-muted">{text}</p>}
    </div>
  );
}

function Avatar({ size = 36 }: { size?: number }) {
  if (profile.photo) {
    return (
      <Image
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        width={size}
        height={size}
        className="rounded-full object-cover ring-2 ring-white/10"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-xs font-bold text-white ring-2 ring-white/10"
      style={{ width: size, height: size }}
    >
      AA
    </span>
  );
}

function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="grid-lines absolute inset-0" />
      <div className="stars absolute inset-0" />
      <div className="aurora -left-40 -top-48 h-[560px] w-[680px] bg-[radial-gradient(closest-side,rgba(99,102,241,0.4),transparent)]" />
      <div className="aurora -right-40 -top-10 h-[520px] w-[600px] bg-[radial-gradient(closest-side,rgba(168,85,247,0.3),transparent)] [animation-delay:-8s]" />
      <div className="aurora left-1/3 top-[45%] h-[460px] w-[560px] bg-[radial-gradient(closest-side,rgba(34,211,238,0.16),transparent)] [animation-delay:-14s]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-canvas" />
    </div>
  );
}

function Hero() {
  const n = profile.audience.length;
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 sm:pt-40">
      <Backdrop />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0">
          <p className="glass inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full px-3.5 py-1.5 text-xs font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inset-0 rounded-full bg-money" />
              <span className="relative h-2 w-2 rounded-full bg-money" />
            </span>
            Available for new projects
            <span className="h-3 w-px bg-white/15" aria-hidden />
            <span className="text-fg">{profile.role}</span>
          </p>
          <h1 className="mt-7 text-[2.6rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl lg:text-[3.6rem] xl:text-[3.9rem]">
            <span className="text-gradient pr-1 font-display font-normal">AI agents</span>{" "}
            <span className="text-gradient-soft">that answer your customers, qualify leads and book appointments.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={cta.href} {...ctaProps} className="btn-primary h-12 px-6 text-sm">
              <CtaIcon /> {cta.label}
            </a>
            <a href="#projects" className="btn-ghost h-12 px-6 text-sm">
              See my work <ArrowRight />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3 text-sm text-muted">
            <Avatar />
            <p>
              <span className="font-semibold text-fg">Hi, I&apos;m {profile.name}.</span> I design, build, test and hand
              over every agent myself.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none">
          <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-tr from-indigo-600/30 via-violet-600/20 to-cyan-400/20 blur-3xl" />
          <LiveCall />
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-6xl px-5">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-subtle">
          Built for teams that can&apos;t afford to miss a customer
        </p>
        <div className="marquee mt-5 overflow-hidden">
          <ul className="marquee-track">
            {[...profile.audience, ...profile.audience].map((a, i) => (
              <li
                key={`${a}-${i}`}
                aria-hidden={i >= n || undefined}
                className="glass mr-3 whitespace-nowrap rounded-full px-5 py-2 text-sm text-muted"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-6xl px-5 pb-24 sm:pb-28">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] lg:grid-cols-4">
          {heroStats.map((s) => (
            <li key={s.label} className="bg-[#0a0b10] px-5 py-7 sm:px-7">
              <p className="text-gradient text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm leading-snug text-muted">{s.label}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-center text-xs text-subtle">Measured in my own testing on demo projects, not client deployments.</p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <Reveal>
          {profile.photo && (
            <div className="mb-8">
              <Avatar size={72} />
            </div>
          )}
          <SectionHeading eyebrow="About" title="Agents you can trust with your customers" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {profile.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="card gradient-border p-2">
            <dl className="divide-y divide-white/[0.06]">
              {profile.facts.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-6 px-5 py-5">
                  <dt className="text-sm text-subtle">{f.label}</dt>
                  <dd className="text-right font-semibold text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const WAVE = [0.35, 0.6, 0.9, 0.5, 1, 0.7, 0.95, 0.45, 0.75, 1, 0.55, 0.8, 0.4, 0.9, 0.65, 0.5, 0.85, 0.6, 0.35, 0.7, 0.5, 0.9];

function VoiceDecor() {
  return (
    <div aria-hidden className="glass rounded-2xl p-4">
      <p className="text-xs text-subtle">Incoming call · answered in ~2 s</p>
      <div className="mt-3 flex h-12 items-center gap-[3px]">
        {WAVE.map((h, i) => (
          <span
            key={i}
            className="wave-bar w-1 flex-1 rounded-full bg-gradient-to-t from-indigo-500 to-cyan-300"
            style={{ height: `${h * 100}%`, animationDelay: `${(i % 8) * 100}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

function ChecksDecor() {
  const rows = [
    { ok: true, text: "Answers only from your own data" },
    { ok: true, text: "Sensitive questions go to a human" },
    { ok: true, text: "Cost per conversation tracked" },
    { ok: false, text: "Found: refund above your limit" },
  ];
  return (
    <ul aria-hidden className="glass space-y-2 rounded-2xl p-4 text-[13px]">
      {rows.map((r) => (
        <li key={r.text} className="flex items-center gap-2">
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-full ${r.ok ? "bg-money/15 text-money" : "bg-warn/15 text-warn"}`}
          >
            {r.ok ? <Check className="h-3 w-3" /> : "!"}
          </span>
          <span className={r.ok ? "text-muted" : "text-warn"}>{r.text}</span>
        </li>
      ))}
    </ul>
  );
}

function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="What I can build for you"
            text="Agents that take real work off your team's plate, with the safety rules and cost limits that make them trustworthy."
          />
        </Reveal>
        <SpotlightGroup className="mt-14 grid gap-4 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[i] ?? Wrench;
            const wide = i === 0 || i === 3;
            return (
              <Reveal key={s.title} delay={i * 80} className={wide ? "lg:col-span-2" : ""}>
                <div className="spotlight card h-full overflow-hidden p-7 transition hover:border-white/15">
                  <div className={`relative z-10 grid h-full gap-7 ${wide ? "lg:grid-cols-[1fr_1fr] lg:items-center" : ""}`}>
                    <div>
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-indigo-500/25 to-violet-500/10 text-brand-ink shadow-[0_0_24px_rgba(99,102,241,0.25)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 text-xl font-semibold text-fg">{s.title}</h3>
                      <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                    </div>
                    {i === 0 && <VoiceDecor />}
                    {i === 3 && <ChecksDecor />}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </SpotlightGroup>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative isolate overflow-x-clip py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-40 -z-10 h-[600px] w-[900px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(99,102,241,0.14),transparent)]"
      />
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Working agents, not slideware"
            text="Real models, real tools, fictional businesses. Open any project for the full case study: problem, what I built, and measured results."
          />
        </Reveal>
        <SpotlightGroup className="mt-14 grid gap-5 lg:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 80} className={i === 0 ? "lg:col-span-2" : ""}>
              <ProjectSummary project={p} index={i} featured={i === 0} />
            </Reveal>
          ))}
        </SpotlightGroup>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="how-i-work" className="relative border-y border-white/[0.06] bg-white/[0.012] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading eyebrow="How I work" title="Reliable before it's clever" center />
        </Reveal>
        <Reveal delay={100}>
          <SpotlightGroup className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => {
              const Icon = principleIcons[i] ?? Check;
              return (
                <div key={p.title} className="spotlight relative bg-canvas p-7">
                  <div className="relative z-10">
                    <Icon className="h-5 w-5 text-brand-ink" />
                    <p className="mt-4 font-semibold text-fg">{p.title}</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
                  </div>
                </div>
              );
            })}
          </SpotlightGroup>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="mt-24 text-center text-xs font-semibold uppercase tracking-[0.18em] text-subtle">Working together</h3>
          <ol className="relative mt-10 grid gap-10 md:grid-cols-4 md:gap-6 md:before:absolute md:before:inset-x-[12%] md:before:top-5 md:before:h-px md:before:bg-gradient-to-r md:before:from-transparent md:before:via-indigo-400/50 md:before:to-transparent">
            {engagement.map((e, i) => (
              <li key={e.step} className="relative text-center">
                <span className="relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-brand/40 bg-canvas text-sm font-semibold text-brand-ink shadow-[0_0_28px_rgba(99,102,241,0.4)]">
                  {i + 1}
                </span>
                <p className="mt-4 font-semibold text-fg">{e.step}</p>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">{e.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.45fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="FAQ" title="Questions clients ask before hiring me" />
          <p className="mt-6 text-muted">
            Something else on your mind?{" "}
            <a href={mailto} className="font-semibold text-brand-ink underline decoration-brand/40 underline-offset-4 hover:decoration-brand">
              Email me
            </a>{" "}
            and I&apos;ll answer honestly.
          </p>
        </div>
        <div className="space-y-3">
          {faq.map((item) => (
            <details key={item.q} className="card group px-6 py-5 transition-colors open:border-brand/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-fg [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-lg leading-none text-muted transition group-open:rotate-45 group-open:border-brand/40 group-open:text-brand-ink"
                >
                  +
                </span>
              </summary>
              <p className="pt-3 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const social = [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
  ].filter((s) => s.href);
  const steps = [
    "Tell me what you'd like to automate and which tools you use today.",
    "I reply with an honest view: is an agent the right fit, and what would it handle?",
    "If it is, you get a fixed-scope quote and a clear finish line.",
  ];
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-24 sm:pb-32">
      <Reveal>
        <div className="card gradient-border relative isolate overflow-hidden px-6 py-14 sm:px-14 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="aurora -left-32 -top-40 h-[460px] w-[560px] bg-[radial-gradient(closest-side,rgba(99,102,241,0.38),transparent)]" />
            <div className="aurora -bottom-48 -right-20 h-[460px] w-[560px] bg-[radial-gradient(closest-side,rgba(168,85,247,0.28),transparent)] [animation-delay:-10s]" />
            <div className="stars absolute inset-0 opacity-70" />
          </div>
          <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300" aria-hidden />
                Contact
              </p>
              <h2 className="mt-3 pb-1 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                <span className="text-gradient-soft">Tell me the workflow.</span>{" "}
                <span className="text-gradient">I&apos;ll tell you honestly if an agent fits.</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                Send one typical customer question and I&apos;ll record a short video of an agent handling it, so you can
                see what it would and wouldn&apos;t do in your business.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href={cta.href} {...ctaProps} className="btn-primary h-12 px-6 text-sm">
                  <CtaIcon /> {cta.label}
                </a>
                {cta.external && (
                  <a href={mailto} className="btn-ghost h-12 px-6 text-sm">
                    {profile.email}
                  </a>
                )}
                {social.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="btn-ghost h-12 px-5 text-sm">
                    {s.label} <ArrowUpRight />
                  </a>
                ))}
              </div>
              {!cta.external && (
                <p className="mt-4 text-sm text-subtle">
                  Opens an email with a short template to fill in. Or write to{" "}
                  <span className="text-muted">{profile.email}</span>.
                </p>
              )}
            </div>
            <div className="glass rounded-3xl p-6 sm:p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-subtle">What happens next</h3>
              <ol className="relative mt-6 space-y-6 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-gradient-to-b before:from-indigo-400/60 before:to-violet-400/10">
                {steps.map((s, i) => (
                  <li key={s} className="relative flex gap-4 text-[15px] leading-relaxed text-muted">
                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-canvas text-xs font-semibold text-brand-ink">
                      {i + 1}
                    </span>
                    <span className="pt-1">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className={displaySerif.variable}>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Approach />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
