import Link from "next/link";
import type { Project } from "@/content/site";
import { ArrowUpRight, Check, Code, Eye, Play, Sparkles, Wrench } from "./icons";
import { ProjectVisual } from "./project-visual";

function ExternalButton({ href, children, primary = false }: { href: string; children: React.ReactNode; primary?: boolean }) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${primary ? "btn-primary" : "btn-ghost"} h-11 px-5 text-sm`}>
      {children}
    </a>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink">
      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300" aria-hidden />
      {children}
    </h2>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { links } = project;
  const hasLinks = Boolean(links.demo || links.video || links.code);

  return (
    <article id={project.id}>
      <header className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
            <span className="font-mono text-subtle">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-5 bg-white/15" aria-hidden />
            {project.badge}
          </p>
          <h1 className="text-gradient-soft mt-4 pb-1 text-5xl font-semibold tracking-[-0.035em] sm:text-6xl">{project.name}</h1>
          <p className="mt-4 text-xl leading-relaxed text-muted">{project.tagline}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-warn/25 bg-warn/10 px-3 py-1 text-xs font-semibold text-warn">
            <Sparkles className="h-3.5 w-3.5" /> Demo project · fictional business, real working agent
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ExternalButton href={links.demo} primary>
              Try the live demo <ArrowUpRight />
            </ExternalButton>
            <ExternalButton href={links.video}>
              <Play className="h-3.5 w-3.5" /> 2-min walkthrough
            </ExternalButton>
            <ExternalButton href={links.code}>
              <Code /> Code
            </ExternalButton>
            {!hasLinks && (
              <Link href="/#contact" className="btn-ghost h-11 px-5 text-sm">
                Ask me for a live walkthrough <ArrowUpRight />
              </Link>
            )}
          </div>
        </div>
        <ProjectVisual kind={project.visual} />
      </header>

      <section className="mt-24" aria-labelledby={`${project.id}-results`}>
        <div id={`${project.id}-results`}>
          <Label>Results</Label>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] lg:grid-cols-4">
          {project.results.map((r) => (
            <li key={r.label} className="bg-[#0a0b10] p-6">
              <span
                className={`text-gradient block font-semibold tracking-tight tabular-nums ${r.value.length > 8 ? "text-2xl sm:text-[1.7rem]" : "text-3xl sm:text-4xl"}`}
              >
                {r.value}
              </span>
              <span className="mt-2 block text-sm leading-snug text-muted">{r.label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-subtle">{project.resultsNote}</p>
      </section>

      <div className="mt-16 grid gap-4 md:grid-cols-2">
        <section className="card p-7">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-danger/25 bg-danger/10 text-danger">
            <Eye className="h-5 w-5" />
          </span>
          <h2 className="mt-5 text-lg font-semibold text-fg">The problem</h2>
          <p className="mt-2 leading-relaxed text-muted">{project.problem}</p>
        </section>
        <section className="card p-7">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-money/25 bg-money/10 text-money">
            <Wrench className="h-5 w-5" />
          </span>
          <h2 className="mt-5 text-lg font-semibold text-fg">The solution</h2>
          <p className="mt-2 leading-relaxed text-muted">{project.solution}</p>
        </section>
      </div>

      <section className="card gradient-border mt-4 p-7 sm:p-9">
        <Label>What I built</Label>
        <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {project.howItWorks.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed text-muted">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand-ink">
                <Check className="h-3.5 w-3.5" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <section className="card p-7">
          <Label>Use it for</Label>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.useCases.map((u) => (
              <li key={u} className="rounded-full border border-brand/25 bg-brand/10 px-3 py-1.5 text-sm font-medium text-brand-ink">
                {u}
              </li>
            ))}
          </ul>
        </section>
        <section className="card border-warn/15 p-7">
          <Label>What&apos;s simulated in the demo</Label>
          <p className="mt-5 text-sm leading-relaxed text-muted">{project.simulated}</p>
        </section>
      </div>
      <p className="mt-6 text-xs text-subtle">Technology: {project.stack.join(" · ")}</p>
    </article>
  );
}
