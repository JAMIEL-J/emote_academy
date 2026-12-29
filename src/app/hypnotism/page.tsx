import { ProgramDetailTemplate } from "@/components/ProgramDetailTemplate";
import { ALL_PROGRAMS } from "@/data/programsData";

export const metadata = {
  title: "Hypnotism, Mentalism & Street Magic — Emote Academy",
  description:
    "Structured training in Hypnotism, Mentalism, and Street Magic with Arjun Satheesh at Emote Academy.",
};

export default function HypnotismPage() {
  const program = ALL_PROGRAMS.find((p) => p.slug === "hypnotism")!;
  return <ProgramDetailTemplate program={program} />;
}
