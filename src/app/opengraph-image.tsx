import { profile } from "@/content/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = `${profile.name}: ${profile.headline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOg({
    eyebrow: `${profile.name} · ${profile.role}`,
    title: profile.headline,
    chips: ["AI receptionist", "Lead response agent", "Human-approved support agent"],
  });
}
