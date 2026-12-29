"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { InnerPageHeader } from "@/components/InnerPageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ALL_PROGRAMS, type ProgramDetail } from "@/data/programsData";

interface ProgramDetailTemplateProps {
  program: ProgramDetail;
}

export function ProgramDetailTemplate({ program }: ProgramDetailTemplateProps) {
  const related = ALL_PROGRAMS.filter((p) => p.slug !== program.slug).slice(0, 3);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar />

      <InnerPageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Programs", href: "/programs" },
          { label: program.shortTitle },
        ]}
        emoji={program.emoji}
        title={program.title}
        subtitle={program.tagline}
      />

      {/* Main Program Content (Full-Width Responsive Container) */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
        {/* Hero Image */}
        <div
          className={`overflow-hidden rounded-[24px] border-2 border-dashed ${program.borderColor} bg-[#FFF8EE] p-2 shadow-sm sm:rounded-[32px] sm:p-3`}
        >
          <img
            src={program.heroImage}
            alt={program.title}
            className="h-[240px] w-full rounded-2xl object-cover sm:h-[420px] lg:h-[500px]"
          />
        </div>

        {/* Program Overview */}
        <section className="mt-12">
          <h2 className="text-2xl font-extrabold text-[#131126] sm:text-3xl">Program Overview</h2>
          <p className="mt-4 text-base leading-relaxed text-[#4E5066] sm:text-lg">
            {program.overview}
          </p>
        </section>

        {/* Content of the Program */}
        <section className="mt-12">
          <h2 className="text-2xl font-extrabold text-[#131126] sm:text-3xl">
            {program.contentHeading}
          </h2>
          <ul className="mt-5 space-y-3.5">
            {program.contentItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-[#FFF8EE] px-5 py-3.5 text-sm font-medium text-[#131126] sm:text-base"
              >
                <span className="mt-0.5 text-[#F23D75]">✔</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Objectives of the Program (+ Optional Secondary Image) */}
        <section className="mt-12 grid items-center gap-8 md:grid-cols-12">
          <div className={program.secondaryImage ? "md:col-span-7" : "md:col-span-12"}>
            <h2 className="text-2xl font-extrabold text-[#131126] sm:text-3xl">
              {program.objectivesHeading}
            </h2>
            <ul className="mt-5 space-y-3">
              {program.objectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#4E5066] sm:text-base"
                >
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#1CA7C9]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={program.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#F23D75] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:scale-[1.03] hover:bg-[#d92b62]"
              >
                {program.ctaLabel} <span aria-hidden="true">↗</span>
              </Link>
              <a
                href="tel:09994066902"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#131126]/12 bg-[#FFF8EE] px-6 py-3.5 text-sm font-bold text-[#131126] transition hover:border-[#1CA7C9]"
              >
                📞 Call +91 99940 66902
              </a>
            </div>
          </div>

          {program.secondaryImage && (
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-3xl border-4 border-[#FFD166] bg-[#FFF8EE] p-1.5 shadow-md">
                <img
                  src={program.secondaryImage}
                  alt={program.title}
                  className="h-64 w-full rounded-2xl object-cover sm:h-72"
                />
              </div>
            </div>
          )}
        </section>

        {/* Special Trainer & Slideshow (Hypnotism) */}
        {program.trainer && (
          <section className="mt-14 rounded-[28px] border-2 border-dashed border-[#A78BFA] bg-[#FFF8EE] p-6 sm:p-10">
            <p className="font-hand text-2xl font-bold text-[#F23D75]">✨ Featured Trainer</p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#131126] sm:text-4xl">
              {program.trainer.name}
            </h2>
            <p className="mt-1 text-sm font-bold text-[#7C3AED]">{program.trainer.subtitle}</p>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4E5066] sm:text-base">
              {program.trainer.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {program.trainer.slides.map((slide, idx) => (
                <div
                  key={slide}
                  className="overflow-hidden rounded-2xl border-2 border-white bg-white p-1 shadow-sm"
                >
                  <img
                    src={slide}
                    alt={`${program.trainer?.name} live session ${idx + 1}`}
                    className="h-56 w-full rounded-xl object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Extra Highlight Cards (Communication / Soft Skills) */}
        {program.extraCards && program.extraCards.length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-extrabold text-[#131126] sm:text-3xl">
              Inside the Sessions
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {program.extraCards.map((card) => (
                <div
                  key={card.title}
                  className="overflow-hidden rounded-3xl border border-black/10 bg-[#FFFDF9] p-4 shadow-xs"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-44 w-full rounded-2xl object-cover"
                  />
                  <h3 className="mt-4 text-lg font-extrabold text-[#131126]">{card.title}</h3>
                  <p className="mt-1.5 text-sm text-[#4E5066]">{card.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Demo Class Video */}
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold text-[#131126] sm:text-3xl">Our Demo Class</h2>
          <div className="mt-5 overflow-hidden rounded-3xl border-2 border-dashed border-[#1CA7C9] bg-[#FFF8EE] p-2.5">
            <div className="aspect-video w-full overflow-hidden rounded-2xl">
              <iframe
                src={program.demoVideoEmbed}
                title={`${program.title} Demo Class`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </section>

        {/* More Programs */}
        <section className="mt-16 border-t-2 border-dashed border-black/10 pt-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-[#131126] sm:text-3xl">
              Explore Other Programs
            </h2>
            <Link
              href="/programs"
              className="text-sm font-bold text-[#F23D75] hover:underline"
            >
              View All Programs →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}`}
                className={`group rounded-3xl border-2 border-dashed ${rel.borderColor} bg-white p-4 transition hover:-translate-y-1 hover:shadow-md`}
              >
                <img
                  src={rel.heroImage}
                  alt={rel.title}
                  className="h-40 w-full rounded-2xl object-cover"
                />
                <h3 className="mt-4 text-base font-extrabold text-[#131126] group-hover:text-[#F23D75]">
                  <span className="mr-1.5">{rel.emoji}</span>
                  {rel.shortTitle}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#4E5066]">{rel.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Wavy Divider into Cream Footer */}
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
