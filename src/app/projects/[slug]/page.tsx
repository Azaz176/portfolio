import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CtaIcon, Footer, Nav, cta, ctaProps } from "@/components/site-chrome";
import { PageGlow } from "@/components/page-glow";
import { ProjectCard } from "@/components/project-card";
import { ArrowRight } from "@/components/icons";
import { labAgents, profile, projects } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return {};
  const title = `${project.name}: case study · ${profile.name}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: { title, description: project.summary, type: "article", url: `/projects/${project.id}` },
    twitter: { card: "summary_large_image", title, description: project.summary },
  };
}

async function ProjectContent({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.id === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm font-medium text-muted transition hover:text-fg"
      >
        <ArrowRight className="h-3.5 w-3.5 rotate-180" /> All projects
      </Link>
      <div className="mt-8">
        <ProjectCard project={project} index={index} />
      </div>

      {project.id === "ops-agent" && (
        <section className="mt-16">
          <h2 className="text-gradient-soft text-2xl font-semibold tracking-tight">Also in the NexusAI lab</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {labAgents.map((a) => (
              <li key={a.name} className="card p-5">
                <p className="font-semibold text-fg">{a.name}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card gradient-border relative isolate mt-16 overflow-hidden p-8 sm:p-12">
        <div
          aria-hidden
          className="aurora -right-32 -top-40 -z-10 h-[400px] w-[520px] bg-[radial-gradient(closest-side,rgba(99,102,241,0.32),transparent)]"
        />
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-gradient-soft pb-1 text-3xl font-semibold tracking-tight sm:text-4xl">Need something like this?</h2>
            <p className="mt-2 text-lg text-muted">Tell me the workflow. I&apos;ll say honestly whether an agent fits.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={cta.href} {...ctaProps} className="btn-primary h-12 px-6 text-sm">
              <CtaIcon /> {cta.label}
            </a>
            <Link href={`/projects/${next.id}`} className="btn-ghost h-12 px-6 text-sm">
              Next: {next.name} <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ProjectPage({ params }: Props) {
  return (
    <>
      <Nav />
      <main id="main" className="relative isolate min-h-[70vh] pb-24 pt-28 sm:pt-36">
        <PageGlow />
        <div className="mx-auto max-w-6xl px-5">
          <Suspense fallback={null}>
            <ProjectContent params={params} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
