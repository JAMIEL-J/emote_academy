import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { InnerPageHeader } from "@/components/InnerPageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ALL_PROGRAMS } from "@/data/programsData";

export const metadata = {
  title: "Our Programs — Emote Academy",
  description:
    "Explore English Communication, Soft Skills, Drama, IELTS, Art & Craft, Hypnotism, and Story Telling programs at Emote Academy.",
};

export default function ProgramsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar />

      <InnerPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs" }]}
        title="Our Programs"
        subtitle="Comprehensive programs in English communication, soft skills, drama techniques, and creative expression."
      />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {ALL_PROGRAMS.map((prog) => (
            <article
              key={prog.slug}
              className={`group flex flex-col rounded-3xl border-2 border-dashed ${prog.borderColor} bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="h-56 w-full overflow-hidden rounded-2xl bg-[#FFF8EE]">
                <img
                  src={prog.heroImage}
                  alt={prog.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between pt-5">
                <div>
                  <h2 className="text-xl font-extrabold text-[#131126]">
                    <span className="mr-1.5">{prog.emoji}</span>
                    {prog.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E5066]">{prog.tagline}</p>
                </div>

                <div className="mt-5">
                  <Link
                    href={`/${prog.slug}`}
                    className="inline-block border-b-2 border-[#131126] pb-0.5 text-sm font-bold text-[#131126] transition hover:border-[#F23D75] hover:text-[#F23D75]"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 54" preserveAspectRatio="none" className="h-8 w-full sm:h-12">
          <path
            d="M0,24 C60,48 120,0 180,24 C240,48 300,0 360,24 C420,48 480,0 540,24 C600,48 660,0 720,24 C780,48 840,0 900,24 C960,48 1020,0 1080,24 C1140,48 1200,0 1260,24 C1320,48 1380,0 1440,24 L1440,54 L0,54 Z"
            fill="#FFF8EE"
          />
        </svg>
      </div>

      <SiteFooter />
    </div>
  );
}
