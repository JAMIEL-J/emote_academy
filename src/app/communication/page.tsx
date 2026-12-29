import { ProgramDetailTemplate } from "@/components/ProgramDetailTemplate";
import { ALL_PROGRAMS } from "@/data/programsData";

export const metadata = {
  title: "Communication — Emote Academy",
  description:
    "Enhance your English communication, fluency, pronunciation, and real-world conversational confidence at Emote Academy.",
};

export default function CommunicationPage() {
  const program = ALL_PROGRAMS.find((p) => p.slug === "communication")!;
  return <ProgramDetailTemplate program={program} />;
}
