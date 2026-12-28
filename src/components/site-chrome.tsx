import Link from "next/link";
import { profile } from "@/content/site";
import { Calendar, Mail } from "./icons";
import { MobileMenu } from "./mobile-menu";

const body = [
  "Hi Azaz,",
  "",
  "My business: ",
  "The workflow I'd like to automate (calls, leads, support, bookings...): ",
  "Tools we use today (calendar, CRM, phone system): ",
  "",
  "Thanks,",
].join("\n");

export const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(body)}`;

/** Main call to action: booking link if set, otherwise a pre-filled email. */
export const cta = profile.bookingUrl
  ? { href: profile.bookingUrl, label: "Book a free 20-min call", external: true }
  : { href: mailto, label: "Email me your use case", external: false };

export const CtaIcon = cta.external ? Calendar : Mail;

export const ctaProps = cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#projects", label: "Work" },
  { href: "/#how-i-work", label: "Process" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-tight text-fg">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-[12px] font-bold text-white shadow-lg shadow-indigo-500/25 transition-transform group-hover:rotate-6">
        AA
      </span>
      {profile.name}
    </Link>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-white px-3 py-2 text-sm text-black focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <nav
        className="glass relative mx-auto flex h-14 max-w-5xl items-center gap-4 rounded-full pl-4 pr-2 shadow-2xl shadow-black/40"
        aria-label="Main"
      >
        <Logo />
        <div className="ml-auto hidden items-center gap-1 text-sm md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-muted transition hover:bg-white/[0.06] hover:text-fg"
            >
              {l.label}
            </Link>
          ))}
        </div>
        <a href={cta.href} {...ctaProps} className="btn-primary ml-auto h-10 px-4 text-sm md:ml-2">
          <CtaIcon /> Hire me
        </a>
        <MobileMenu links={links} />
      </nav>
    </header>
  );
}

export function Footer() {
  const social = [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
  ].filter((s) => s.href);
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-subtle">
            {profile.role}. Voice and chat agents that answer, qualify and book, tested before they talk to your
            customers.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={mailto} className="break-all text-muted transition hover:text-fg">
                {profile.email}
              </a>
            </li>
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted transition hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-subtle sm:flex-row sm:justify-between">
          <p>© 2026 {profile.name}</p>
          <p>Demos use fictional businesses and sample data. Results come from testing, not client deployments.</p>
        </div>
      </div>
    </footer>
  );
}
