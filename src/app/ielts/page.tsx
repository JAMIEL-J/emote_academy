import { ProgramDetailTemplate } from "@/components/ProgramDetailTemplate";
import { ALL_PROGRAMS } from "@/data/programsData";

export const metadata = {
  title: "IELTS Preparation — Emote Academy",
  description:
    "Structured IELTS training focusing on Listening, Reading, Writing, and Speaking at Emote Academy.",
};

export default function IeltsPage() {
  const program = ALL_PROGRAMS.find((p) => p.slug === "ielts")!;
  return <ProgramDetailTemplate program={program} />;
}
