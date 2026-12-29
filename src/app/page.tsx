"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { EmoteLoader } from "@/components/EmoteLoader";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import {
  GALLERY_PHOTOS,
  LEADERS,
  LEARNING_ACTIVITIES,
  OUR_PROMISE,
  PROGRAMS,
} from "@/data/emoteHomeData";

function WavyDivider({ fill = "#FFFFFF" }: { fill?: string }) {
  return (
    <div className="w-full overflow-hidden leading-none">
      <svg
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        className="h-8 w-full sm:h-12"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,24 C60,48 120,0 180,24 C240,48 300,0 360,24 C420,48 480,0 540,24 C600,48 660,0 720,24 C780,48 840,0 900,24 C960,48 1020,0 1080,24 C1140,48 1200,0 1260,24 C1320,48 1380,0 1440,24 L1440,54 L0,54 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  const handleReveal = useCallback(() => {
    setRevealed(true);
  }, []);

  useGSAP(
    () => {
      if (!revealed) return;

      gsap.fromTo(
        ".hero-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".hero-photo-strip",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.12,
          ease: "power3.out",
        }
      );

      window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    },
    { scope: pageRef, dependencies: [revealed] }
  );

  useGSAP(
    () => {
      gsap.to(".float-doodle", {
        rotation: (i) => (i % 2 === 0 ? 360 : -360),
        duration: (i) => 12 + (i % 4) * 2,
        repeat: -1,
        ease: "none",
      });

      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        const items = section.querySelectorAll(".reveal-item");
        if (!items.length) return;
        gsap.from(items, {
          y: 24,
          duration: 0.6,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: pageRef }
  );

  const programStyles = [
    { border: "border-[#F23D75]", emoji: "💬", href: "/communication" },
    { border: "border-[#1CA7C9]", emoji: "🤝", href: "/soft-skills" },
    { border: "border-[#FFB800]", emoji: "🎭", href: "/drama" },
  ];

  const promiseStyles = [
    "bg-[#FFE4EF]",
    "bg-[#FFF4CC]",
    "bg-[#DDF7FC]",
    "bg-[#E6F9D5]",
  ];

  const leaderBorders = [
    "border-[#F23D75]",
    "border-[#FFB800]",
    "border-[#1CA7C9]",
    "border-[#7BC950]",
  ];

  return (
    <div id="top" ref={pageRef} className="relative w-full min-h-screen overflow-x-hidden">
      {/* Fast Medium-Size Emote Loader + Cut-Through Transition */}
      <EmoteLoader onReveal={handleReveal} />

      {/* Floating Pill Navigation (Desktop + Mobile Drawer) */}
      <Navbar />

      {/* =========================================================
          SECTION 1: HERO (Warm Cream + Doodle Pattern + Double Cloud Photo)
          ========================================================= */}
      <section className="hero-doodle-bg relative w-full pt-28 sm:pt-36">
        {/* Big Playful Floating Doodles (Sun, Stars, Cloud, Paper Plane, Music Note, Pencil, Mask) */}
        {/* 1. Big Sun (Top Left) */}
        <svg
          className="float-doodle pointer-events-none absolute left-[4%] top-24 hidden h-20 w-20 text-[#FFB800] md:block lg:h-24 lg:w-24"
          viewBox="0 0 64 64"
          fill="none"
        >
          <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="3.5" />
          <path
            d="M32 6V13M32 51V58M6 32H13M51 32H58M14 14L19 19M45 45L50 50M50 14L45 19M19 45L14 50"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="27" cy="29" r="2" fill="currentColor" />
          <circle cx="37" cy="29" r="2" fill="currentColor" />
          <path d="M27 36C29 39 35 39 37 36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>

        {/* 2. Big Green Starburst (Top Right) */}
        <svg
          className="float-doodle pointer-events-none absolute right-[6%] top-28 hidden h-20 w-20 text-[#006837] md:block lg:h-24 lg:w-24"
          viewBox="0 0 64 64"
          fill="currentColor"
        >
          <path d="M32 4L37 22L54 14L42 29L60 36L41 40L48 58L32 45L16 58L23 40L4 36L22 29L10 14L27 22Z" />
        </svg>

        {/* 3. Big Lavender Star (Mid Left) */}
        <svg
          className="float-doodle pointer-events-none absolute left-[7%] top-[28%] hidden h-20 w-20 text-[#D982F5] md:block lg:h-24 lg:w-24"
          viewBox="0 0 64 64"
          fill="currentColor"
        >
          <path d="M32 6L39 23L57 18L44 32L58 46L39 42L32 59L25 42L6 46L20 32L7 18L25 23Z" />
        </svg>

        {/* 4. Big Cyan Planet (Mid Right) */}
        <svg
          className="float-doodle pointer-events-none absolute right-[7%] top-[27%] hidden h-20 w-20 text-[#1CA7C9] md:block lg:h-24 lg:w-24"
          viewBox="0 0 64 64"
          fill="none"
        >
          <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="3.5" />
          <ellipse
            cx="32"
            cy="32"
            rx="27"
            ry="9"
            transform="rotate(-24 32 32)"
            stroke="currentColor"
            strokeWidth="3.5"
          />
        </svg>

        {/* 5. Fluffy Blue Cloud Doodle (Upper Left-Center) */}
        <svg
          className="float-doodle pointer-events-none absolute left-[16%] top-20 hidden h-16 w-20 text-[#38BDF8] lg:block"
          viewBox="0 0 80 54"
          fill="none"
        >
          <path
            d="M18 44H62C70 44 75 38 75 31C75 24 70 19 63 18C61 10 53 4 44 4C34 4 26 11 24 20C14 20 7 27 7 35C7 40 12 44 18 44Z"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* 6. Coral Paper Airplane (Upper Right-Center) */}
        <svg
          className="float-doodle pointer-events-none absolute right-[17%] top-20 hidden h-16 w-16 text-[#F23D75] lg:block"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path
            d="M8 30L56 10L42 54L30 36L8 30Z"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M56 10L30 36" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>

        {/* 7. Gold Sparkle Star (Left below headline) */}
        <svg
          className="float-doodle pointer-events-none absolute left-[18%] top-[23%] hidden h-14 w-14 text-[#FFB800] xl:block"
          viewBox="0 0 64 64"
          fill="currentColor"
        >
          <path d="M32 6L38 26L58 32L38 38L32 58L26 38L6 32L26 26Z" />
        </svg>

        {/* 8. Music Note Doodle (Right below headline) */}
        <svg
          className="float-doodle pointer-events-none absolute right-[18%] top-[22%] hidden h-14 w-14 text-[#A78BFA] xl:block"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path
            d="M24 44V16L50 10V38"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="46" r="7" stroke="currentColor" strokeWidth="4" />
          <circle cx="44" cy="40" r="7" stroke="currentColor" strokeWidth="4" />
        </svg>

        {/* 9. Playful Pencil Doodle (Mid-Lower Left) */}
        <svg
          className="float-doodle pointer-events-none absolute left-[3%] top-[38%] hidden h-14 w-14 text-[#FB923C] xl:block"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path
            d="M14 50L18 36L44 10L54 20L28 46L14 50Z"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M38 16L48 26" stroke="currentColor" strokeWidth="3.5" />
        </svg>

        {/* 10. Pink Heart Burst (Mid-Lower Right) */}
        <svg
          className="float-doodle pointer-events-none absolute right-[3%] top-[38%] hidden h-14 w-14 text-[#F23D75] xl:block"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path
            d="M32 52C32 52 10 38 10 22C10 14 16 9 23 9C27 9 30 11 32 14C34 11 37 9 41 9C48 9 54 14 54 22C54 38 32 52 32 52Z"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>

        <div className="mx-auto flex min-h-[48vh] max-w-5xl flex-col items-center justify-center px-4 pt-10 pb-6 text-center sm:px-8 sm:pt-14 sm:pb-10">
          <p className="hero-reveal font-hand text-2xl font-bold text-[#F23D75] sm:text-3xl">
            Language Shapes Futures; Confidence Drives Success
          </p>
          <h1 className="hero-reveal mt-4 text-4xl font-extrabold leading-[1.1] tracking-[-1.5px] text-[#131126] sm:text-6xl lg:text-[72px] lg:leading-[79px]">
            Empower Your Future <br className="hidden sm:inline" />
            With Expression
          </h1>
          <p className="hero-reveal mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#4E5066] sm:text-lg">
            At Emote Academy, we offer comprehensive programs in English communication,
            soft skills, and drama techniques for real-world confidence.
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#programs"
              className="inline-flex items-center gap-2 rounded-full bg-[#F23D75] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(242,61,117,0.3)] transition hover:scale-[1.03] hover:bg-[#d92b62] sm:text-base"
            >
              Explore Programs <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Tall Dramatic Uneven Cloud Cutout Hero Photo */}
        <div className="hero-photo-strip relative mt-4 w-full overflow-hidden sm:mt-6">
          {/* Top Tall Uneven Cloud Puffs (160+ unit vertical swing, zero clipping) */}
          <svg
            viewBox="0 0 1440 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -top-0.5 z-10 h-28 w-full sm:h-40 md:h-52"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,0 L1440,0 L1440,145
                 A 115,105 0 0,0 1245,112
                 A 72,66 0 0,0 1120,168
                 A 148,132 0 0,0 865,122
                 A 64,58 0 0,0 755,180
                 A 132,120 0 0,0 515,108
                 A 88,80 0 0,0 360,166
                 A 124,112 0 0,0 148,118
                 A 82,74 0 0,0 0,162 Z"
              fill="#FFF8EE"
            />
            <path
              d="M0,162
                 A 82,74 0 0,1 148,118
                 A 124,112 0 0,1 360,166
                 A 88,80 0 0,1 515,108
                 A 132,120 0 0,1 755,180
                 A 64,58 0 0,1 865,122
                 A 148,132 0 0,1 1120,168
                 A 72,66 0 0,1 1245,112
                 A 115,105 0 0,1 1440,145"
              fill="none"
              stroke="#F5B727"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="h-[72vh] min-h-[460px] w-full sm:h-[90vh] lg:h-[105vh]">
            <img
              src="/images/14770-dOq8EMG8z0cljnwy.jpg"
              alt="Emote Academy communication and drama training"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Bottom Tall Uneven Cloud Puffs (160+ unit vertical swing, zero clipping) */}
          <svg
            viewBox="0 0 1440 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -bottom-0.5 z-10 h-28 w-full sm:h-40 md:h-52"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,220 L1440,220 L1440,76
                 A 86,78 0 0,1 1295,52
                 A 138,124 0 0,1 1045,88
                 A 68,62 0 0,1 925,58
                 A 122,110 0 0,1 710,118
                 A 148,132 0 0,1 450,108
                 A 76,68 0 0,1 315,72
                 A 118,106 0 0,1 110,104
                 A 70,64 0 0,1 0,72 Z"
              fill="#FFF8EE"
            />
            <path
              d="M0,72
                 A 70,64 0 0,0 110,104
                 A 118,106 0 0,0 315,72
                 A 76,68 0 0,0 450,108
                 A 148,132 0 0,0 710,118
                 A 122,110 0 0,0 925,58
                 A 68,62 0 0,0 1045,88
                 A 138,124 0 0,0 1295,52
                 A 86,78 0 0,0 1440,76"
              fill="none"
              stroke="#F5B727"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: ABOUT EMOTE (Inline Pills + 4 Clean Horizontal Stats)
          ========================================================= */}
      <section id="about" className="reveal-section w-full bg-[#FFF8EE] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-8 lg:px-12">
          <p className="reveal-item font-hand inline-flex items-center gap-2 text-2xl font-bold text-[#F23D75]">
            🎭 About Emote Academy
          </p>

          <h2 className="reveal-item mx-auto mt-5 max-w-5xl text-xl font-bold leading-[1.5] tracking-tight text-[#141528] sm:text-[36px] sm:leading-[1.38]">
            At Emote Academy,{" "}
            <span className="mx-1 inline-block align-middle">
              <img
                src="/images/img_20230412_145245-A1aB1lBeO1T5vbRj.jpg"
                alt="Learners"
                className="h-9 w-9 rounded-full object-cover sm:h-12 sm:w-12"
              />
            </span>{" "}
            we are your partners in turning challenges into confidence.{" "}
            <span className="mx-1 inline-block align-middle">
              <img
                src="/images/photo-1522202176988-66273c2fd55f.jpg"
                alt="Collaboration"
                className="h-9 w-20 rounded-full object-cover sm:h-12 sm:w-28"
              />
            </span>{" "}
            Using the transformative power of drama and theatre, every session is a stage,
            every activity a performance,{" "}
            <span className="mx-1 inline-block align-middle">
              <img
                src="/images/img_20230511_100550-Aq2qeQqZr0IllQR6.jpg"
                alt="Performance"
                className="h-9 w-9 rounded-full object-cover sm:h-12 sm:w-12"
              />
            </span>{" "}
            and every learner a star.
          </h2>

          <div className="mx-auto mt-14 grid max-w-xs grid-cols-1 gap-6 sm:max-w-none sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "🎭", stat: "Creative", label: "Drama & Theatre Learning", spin: false },
              { icon: "😊", stat: "Everyday", label: "Visible Skill Progress", spin: false },
              { icon: "🎓", stat: "Career", label: "Interview & Stage Ready", spin: false },
              { icon: "🎨", stat: "5+ Programs", label: "Communication to IELTS", spin: true },
            ].map((item) => (
              <div
                key={item.stat}
                className="reveal-item flex items-center justify-start gap-4 text-left sm:justify-center"
              >
                <span
                  className={`inline-flex w-12 shrink-0 items-center justify-center text-3xl sm:text-4xl ${
                    item.spin ? "animate-[spin_10s_linear_infinite]" : ""
                  }`}
                >
                  {item.icon}
                </span>
                <div>
                  <p className="text-xl font-extrabold tracking-tight text-[#141528] sm:text-3xl">
                    {item.stat}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#4E5066] sm:text-sm">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider fill="#FFFFFF" />

      {/* =========================================================
          SECTION 3: PROGRAMS & CLASSES (3-Col Dashed Cards)
          ========================================================= */}
      <section id="programs" className="reveal-section w-full bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <p className="reveal-item font-hand inline-flex items-center gap-2 text-2xl font-bold text-[#F23D75]">
              ✨ Programs &amp; Classes
            </p>
            <h2 className="reveal-item mt-2 text-3xl font-extrabold tracking-tight text-[#141528] sm:text-5xl">
              Empowering Programs for Growing Minds
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROGRAMS.slice(0, 3).map((prog, idx) => {
              const st = programStyles[idx];
              return (
                <article
                  key={prog.title}
                  className={`reveal-item group flex flex-col rounded-3xl border-2 border-dashed ${st.border} bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5`}
                >
                  <div className="h-52 w-full overflow-hidden rounded-2xl sm:h-56">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between pt-5">
                    <div>
                      <h3 className="text-lg font-extrabold text-[#141528]">
                        <span className="mr-1.5">{st.emoji}</span>
                        {prog.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#727586]">{prog.tag}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#4E5066]">
                        {prog.description}
                      </p>
                    </div>
                    <div className="mt-5">
                      <Link
                        href={st.href}
                        className="inline-block border-b-2 border-[#141528] pb-0.5 text-sm font-bold text-[#141528] transition hover:border-[#F23D75] hover:text-[#F23D75]"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="reveal-item mt-10 text-center">
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 rounded-full bg-[#F23D75] px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:scale-[1.03] hover:bg-[#d92b62]"
            >
              View All Programs <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <WavyDivider fill="#FFF8EE" />

      {/* =========================================================
          SECTION 4: WHY CHOOSE US / OUR PROMISE
          ========================================================= */}
      <section className="reveal-section w-full bg-[#FFF8EE] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="reveal-item font-hand inline-flex items-center gap-2 text-2xl font-bold text-[#F23D75]">
              🎯 Why Choose Us
            </p>
            <h2 className="reveal-item mt-2 text-3xl font-extrabold tracking-tight text-[#141528] sm:text-5xl">
              Nurturing Confidence &amp; Building Futures
            </h2>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            {/* Left: Tilted Framed Photo with Pushpin */}
            <div className="reveal-item relative mx-auto w-full max-w-md px-3 lg:col-span-5 lg:px-0">
              <div className="relative -rotate-1 rounded-3xl border-[6px] border-[#F7A38B] bg-white p-1.5 shadow-lg sm:-rotate-2">
                <img
                  src="/images/photo-1552664730-d307ca884978.jpg"
                  alt="Emote Academy interactive workshop"
                  className="h-72 w-full rounded-2xl object-cover sm:h-96"
                />
                <div className="absolute right-2 -top-4 w-24 rotate-6 rounded-xl bg-white p-1.5 shadow-md sm:-right-4 sm:-top-5 sm:w-32">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-lg sm:text-xl">
                    📌
                  </span>
                  <img
                    src="/images/untitled-design-ALp7LXOjoeSyX2xV.webp"
                    alt="Emote Vision"
                    className="h-16 w-full rounded-lg object-cover sm:h-20"
                  />
                </div>
              </div>
            </div>

            {/* Right: 4 Stacked Horizontal Pastel Cards */}
            <div className="grid gap-4 lg:col-span-7">
              {OUR_PROMISE.map((item, idx) => (
                <div
                  key={item.title}
                  className={`reveal-item flex items-start gap-4 rounded-2xl ${promiseStyles[idx]} p-5 shadow-xs transition hover:translate-x-1 sm:items-center`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl shadow-xs sm:h-14 sm:w-14 sm:text-3xl">
                    {item.emoji}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#141528] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4E5066]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WavyDivider fill="#FFFFFF" />

      {/* =========================================================
          SECTION 5: LEARNING ACTIVITIES (-01 to -04 Rows)
          ========================================================= */}
      <section id="activities" className="reveal-section w-full bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <p className="reveal-item font-hand inline-flex items-center gap-2 text-2xl font-bold text-[#F23D75]">
              🎨 Learning Activities
            </p>
            <h2 className="reveal-item mt-2 text-3xl font-extrabold tracking-tight text-[#141528] sm:text-5xl">
              Fun Activities That Inspire Confident Minds
            </h2>
          </div>

          <div className="mt-10 space-y-5">
            {LEARNING_ACTIVITIES.map((act) => (
              <div
                key={act.number}
                className="reveal-item grid items-center gap-4 rounded-3xl border border-black/10 bg-white p-5 shadow-xs transition hover:border-[#F23D75]/40 hover:shadow-md sm:grid-cols-12 sm:gap-5 sm:p-8"
              >
                <div className="sm:col-span-3">
                  <span className="text-lg font-extrabold text-[#141528]">- {act.number}</span>
                </div>
                <div className="flex justify-start sm:col-span-3 sm:justify-center">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${act.iconBg} text-3xl sm:h-16 sm:w-16 sm:text-4xl`}
                  >
                    <span className={act.emoji === "🎨" ? "inline-block animate-[spin_10s_linear_infinite]" : ""}>
                      {act.emoji}
                    </span>
                  </div>
                </div>
                <div className="sm:col-span-6">
                  <h3 className="text-lg font-extrabold text-[#141528] sm:text-2xl">
                    {act.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4E5066]">
                    {act.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider fill="#FFF8EE" />

      {/* =========================================================
          SECTION 6: OUR MENTORS (4-Col Solid Border + Dashed Divider)
          ========================================================= */}
      <section id="team" className="reveal-section w-full bg-[#FFF8EE] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="reveal-item font-hand inline-flex items-center gap-2 text-2xl font-bold text-[#F23D75]">
              🌟 Our Mentors
            </p>
            <h2 className="reveal-item mt-2 text-3xl font-extrabold tracking-tight text-[#141528] sm:text-5xl">
              Passionate Hearts Behind Every Learner
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERS.slice(0, 4).map((leader, idx) => (
              <div
                key={leader.name}
                className={`reveal-item overflow-hidden rounded-3xl border-2 ${leaderBorders[idx]} bg-white p-3 text-center transition hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#FFF8EE]">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3 border-t border-dashed border-black/15 pt-4 pb-2">
                  <h3 className="text-lg font-extrabold text-[#141528]">{leader.name}</h3>
                  <p className="mt-1 text-xs font-medium text-[#4E5066]">{leader.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 7: TESTIMONIAL / QUOTE BANNER
          ========================================================= */}
      <section className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden py-16 sm:min-h-[480px] sm:py-20">
        <img
          src="/images/2150960303-mp8qO4qNQRF8OLQD.jpg"
          alt="Emote Academy learning environment"
          className="absolute inset-0 h-full w-full object-cover brightness-50"
        />

        <div className="reveal-item relative z-10 mx-4 max-w-3xl rounded-2xl bg-white px-6 py-10 text-center shadow-2xl sm:px-16 sm:py-14">
          <div className="text-4xl font-extrabold leading-none text-[#FFD166] sm:text-5xl">
            &ldquo;
          </div>
          <p className="mt-3 text-lg font-extrabold leading-snug text-[#141528] sm:text-3xl">
            With every performance, you grow. With every stage, you shine. Emote Academy turns
            hesitation into applause-worthy confidence.
          </p>
          <div className="mx-auto my-5 h-0.5 w-3/4 bg-gradient-to-r from-transparent via-[#FFD166] to-transparent sm:my-6" />
          <div className="text-base tracking-widest text-[#FFB800] sm:text-lg">★★★★★</div>
          <p className="mt-2 text-xs font-bold text-[#141528] sm:text-sm">
            {LEADERS[0].name}, {LEADERS[0].role}
          </p>
        </div>
      </section>

      {/* =========================================================
          SECTION 8: HAPPY MOMENTS / GALLERY
          ========================================================= */}
      <section id="gallery" className="reveal-section w-full bg-[#FFF8EE] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="reveal-item font-hand inline-flex items-center gap-2 text-2xl font-bold text-[#F23D75]">
              📸 Happy Moments
            </p>
            <h2 className="reveal-item mt-2 text-3xl font-extrabold tracking-tight text-[#141528] sm:text-5xl">
              Smiles, Stage, and Learning in Action
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-12">
            <div className="reveal-item rounded-3xl border-2 border-dashed border-[#F23D75] bg-white p-2 md:col-span-3">
              <img
                src={GALLERY_PHOTOS[0].src}
                alt={GALLERY_PHOTOS[0].alt}
                className="h-60 w-full rounded-2xl object-cover md:h-full"
              />
            </div>
            <div className="reveal-item rounded-3xl border-2 border-[#FFB800] bg-white p-2 md:col-span-4">
              <img
                src={GALLERY_PHOTOS[1].src}
                alt={GALLERY_PHOTOS[1].alt}
                className="h-60 w-full rounded-2xl object-cover sm:h-64"
              />
            </div>
            <div className="reveal-item rounded-3xl border-2 border-dashed border-[#1CA7C9] bg-white p-2 md:col-span-5">
              <img
                src={GALLERY_PHOTOS[2].src}
                alt={GALLERY_PHOTOS[2].alt}
                className="h-60 w-full rounded-2xl object-cover sm:h-64"
              />
            </div>

            <div className="reveal-item rounded-3xl border-2 border-dashed border-[#7BC950] bg-white p-2 md:col-span-5">
              <img
                src={GALLERY_PHOTOS[3].src}
                alt={GALLERY_PHOTOS[3].alt}
                className="h-60 w-full rounded-2xl object-cover sm:h-64"
              />
            </div>
            <div className="reveal-item rounded-3xl border-2 border-[#F23D75] bg-white p-2 md:col-span-4">
              <img
                src={GALLERY_PHOTOS[4].src}
                alt={GALLERY_PHOTOS[4].alt}
                className="h-60 w-full rounded-2xl object-cover sm:h-64"
              />
            </div>
            <div className="reveal-item rounded-3xl border-2 border-dashed border-[#FFB800] bg-white p-2 md:col-span-3">
              <img
                src={GALLERY_PHOTOS[5].src}
                alt={GALLERY_PHOTOS[5].alt}
                className="h-60 w-full rounded-2xl object-cover sm:h-64"
              />
            </div>
          </div>
        </div>
      </section>

      <WavyDivider fill="#FFFFFF" />

      {/* =========================================================
          SECTION 9: SPECIALIZED PROGRAMS (2-Col News Cards)
          ========================================================= */}
      <section className="reveal-section w-full bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="reveal-item font-hand inline-flex items-center gap-2 text-2xl font-bold text-[#F23D75]">
                📰 Specialized Programs
              </p>
              <h2 className="reveal-item mt-2 text-3xl font-extrabold tracking-tight text-[#141528] sm:text-5xl">
                More Ways to Grow at Emote Academy
              </h2>
            </div>
            <Link
              href="/programs"
              className="reveal-item inline-flex items-center gap-2 rounded-full bg-[#F23D75] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:scale-[1.03] hover:bg-[#d92b62]"
            >
              View All Programs <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Link
              href="/ielts"
              className="reveal-item block overflow-hidden rounded-3xl border-2 border-[#F23D75] bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={PROGRAMS[3].image}
                alt={PROGRAMS[3].title}
                className="h-56 w-full rounded-2xl object-cover sm:h-64"
              />
              <div className="mt-4 flex items-center gap-5 border-t border-dashed border-black/15 pt-4">
                <div className="border-r border-dashed border-black/15 pr-5 text-center">
                  <span className="block text-xs font-semibold text-[#727586]">Track</span>
                  <span className="text-lg font-extrabold text-[#141528]">04</span>
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#141528]">{PROGRAMS[3].title}</h3>
                  <p className="mt-0.5 text-xs text-[#4E5066]">{PROGRAMS[3].tag}</p>
                </div>
              </div>
            </Link>

            <Link
              href="/story-telling"
              className="reveal-item block overflow-hidden rounded-3xl border-2 border-[#1CA7C9] bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src="/images/positive-woman-making-notes-outdoor-cafe-Yg2qB4yMDyTMPOzb.jpg"
                alt="Storytelling, Art & Craft, and Mind Mastery"
                className="h-56 w-full rounded-2xl object-cover sm:h-64"
              />
              <div className="mt-4 flex items-center gap-5 border-t border-dashed border-black/15 pt-4">
                <div className="border-r border-dashed border-black/15 pr-5 text-center">
                  <span className="block text-xs font-semibold text-[#727586]">Track</span>
                  <span className="text-lg font-extrabold text-[#141528]">05</span>
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#141528]">
                    Storytelling, Art &amp; Craft &amp; Hypnotism
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4E5066]">
                    Creative Expression &amp; Mind Focus
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <WavyDivider fill="#FFF8EE" />

      <SiteFooter />
    </div>
  );
}
