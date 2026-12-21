import { projects } from "@/content/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Case study by Azaz Ali, AI Agent Engineer";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) {
    return renderOg({ eyebrow: "Azaz Ali · AI Agent Engineer", title: "Case study not found", chips: [] });
  }
  return renderOg({
    eyebrow: `Case study · ${project.name}`,
    title: project.tagline,
    chips: [`${project.metric.value} ${project.metric.label}`, "Demo project"],
  });
}
