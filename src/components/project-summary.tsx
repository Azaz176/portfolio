import Link from "next/link";
import type { Project } from "@/content/site";
import { ArrowRight } from "./icons";
import { ProjectPreview } from "./project-visual";

const tone: Record<Project["visual"], string> = {
  call: "from-indigo-500/20 via-violet-500/[0.07] to-cyan-400/10",
  lead: "from-amber-400/[0.14] via-rose-400/[0.06] to-violet-500/10",
  approval: "from-emerald-400/[0.14] via-teal-400/[0.06] to-indigo-500/10",
};

export function ProjectSummary({ project, index, featured = false }: { project: Project; index: number; featured?: boolean }) {
  return (
    <article
      className={`spotlight card group h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-white/15`}
    >
      <Link
        href={`/projects/${project.id}`}
        aria-label={`${project.name}: read the case study`}
        className={`relative z-10 flex h-full flex-col gap-6 p-5 sm:p-7 ${featured ? "lg:flex-row lg:gap-10" : ""}`}
      >
        <div
          className={`relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br p-5 ${tone[project.visual]} ${featured ? "lg:order-2 lg:w-[46%]" : "min-h-[150px]"}`}
        >
          <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
          <div className="relative h-full">
            <ProjectPreview kind={project.visual} />
          </div>
        </div>

        <div className="flex flex-1 flex-col">
          <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
            <span className="font-mono text-subtle">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-5 bg-white/15" aria-hidden />
            {project.badge}
          </p>
          <h3 className={`mt-3 font-semibold tracking-tight text-fg ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{project.name}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
          <p className="mt-3 text-[13px] leading-snug text-subtle">
            <span className="font-semibold text-muted">Best for:</span> {project.bestFor}
          </p>
          <div className="mt-auto flex items-end justify-between gap-4 pt-7">
            <div>
              <p className="text-gradient text-3xl font-semibold tracking-tight tabular-nums">{project.metric.value}</p>
              <p className="text-[12px] text-subtle">{project.metric.label}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-fg transition group-hover:border-brand/50 group-hover:bg-brand/10">
              Case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
