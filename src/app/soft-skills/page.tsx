import { ProgramDetailTemplate } from "@/components/ProgramDetailTemplate";
import { ALL_PROGRAMS } from "@/data/programsData";

export const metadata = {
  title: "Soft Skills — Emote Academy",
  description:
    "Master teamwork, leadership, emotional intelligence, and problem-solving at Emote Academy.",
};

export default function SoftSkillsPage() {
  const program = ALL_PROGRAMS.find((p) => p.slug === "soft-skills")!;
  return <ProgramDetailTemplate program={program} />;
}
