import { ProgramDetailTemplate } from "@/components/ProgramDetailTemplate";
import { ALL_PROGRAMS } from "@/data/programsData";

export const metadata = {
  title: "Story Telling — Emote Academy",
  description: "Master the art of emotive storytelling and narrative confidence at Emote Academy.",
};

export default function StoryTellingPage() {
  const program = ALL_PROGRAMS.find((p) => p.slug === "story-telling")!;
  return <ProgramDetailTemplate program={program} />;
}
