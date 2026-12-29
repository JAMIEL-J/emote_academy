import { ProgramDetailTemplate } from "@/components/ProgramDetailTemplate";
import { ALL_PROGRAMS } from "@/data/programsData";

export const metadata = {
  title: "Art and Craft — Emote Academy",
  description: "Discover creativity, express passion, and craft your imagination at Emote Academy.",
};

export default function ArtAndCraftPage() {
  const program = ALL_PROGRAMS.find((p) => p.slug === "art-and-craft")!;
  return <ProgramDetailTemplate program={program} />;
}
