import { ProgramDetailTemplate } from "@/components/ProgramDetailTemplate";
import { ALL_PROGRAMS } from "@/data/programsData";

export const metadata = {
  title: "Drama — Emote Academy",
  description:
    "Cultivate drama techniques, improvisation, and stage confidence for real-world success at Emote Academy.",
};

export default function DramaPage() {
  const program = ALL_PROGRAMS.find((p) => p.slug === "drama")!;
  return <ProgramDetailTemplate program={program} />;
}
