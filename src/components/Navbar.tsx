"use client";

import Link from "next/link";
import { useState } from "react";

const PROGRAM_LINKS = [
  { label: "All Programs", href: "/programs" },
  { label: "Communication", href: "/communication" },
  { label: "Soft Skills", href: "/soft-skills" },
  { label: "Drama", href: "/drama" },
  { label: "IELTS", href: "/ielts" },
  { label: "Art & Craft", href: "/art-and-craft" },
  { label: "Hypnotism", href: "/hypnotism" },
  { label: "Story Telling", href: "/story-telling" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-black/8 bg-white/92 px-4 py-2.5 shadow-[0_8px_30px_rgba(20,21,40,0.08)] backdrop-blur-md sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/images/emote-logo-cropped.png"
            alt="Emote Academy"
            className="h-8 w-auto object-contain sm:h-9"
          />
        </Link>

        {/* Clean Desktop Links (Zero Duplicates) */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-semibold text-[#36344d] transition hover:text-[#F23D75]"
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setProgramsOpen(true)}
            onMouseLeave={() => setProgramsOpen(false)}
          >
            <Link
              href="/programs"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#36344d] transition hover:text-[#F23D75]"
            >
              Programs <span className="text-xs">▾</span>
            </Link>
            {programsOpen && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-52 rounded-2xl border border-black/8 bg-white p-2 shadow-xl">
                  {PROGRAM_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3.5 py-2 text-sm font-semibold text-[#36344d] transition hover:bg-[#FFF8EE] hover:text-[#F23D75]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/gallery"
            className="text-sm font-semibold text-[#36344d] transition hover:text-[#F23D75]"
          >
            Gallery
          </Link>
          <Link
            href="/contact"
            className="text-sm font-semibold text-[#36344d] transition hover:text-[#F23D75]"
          >
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#F23D75] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.03] hover:bg-[#d92b62] md:inline-flex"
          >
            Enroll Now <span aria-hidden="true">↗</span>
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-[#FFF8EE] text-[#141528] transition hover:bg-[#FFE8F0] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M6 6L18 18M6 18L18 6" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M4 7H20M4 12H20M4 17H20" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-h-[80vh] w-full max-w-7xl overflow-y-auto rounded-3xl border border-black/8 bg-white/96 p-5 shadow-xl backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-4 py-2.5 text-base font-bold text-[#141528] hover:bg-[#FFF8EE] hover:text-[#F23D75]"
            >
              Home
            </Link>
            <div className="px-4 pt-2 pb-1 text-xs font-bold uppercase tracking-wider text-[#727586]">
              Programs
            </div>
            {PROGRAM_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-6 py-2 text-sm font-semibold text-[#36344d] hover:bg-[#FFF8EE] hover:text-[#F23D75]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/gallery"
              onClick={() => setMobileOpen(false)}
              className="mt-1 rounded-2xl px-4 py-2.5 text-base font-semibold text-[#36344d] hover:bg-[#FFF8EE] hover:text-[#F23D75]"
            >
              Gallery
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-4 py-2.5 text-base font-semibold text-[#36344d] hover:bg-[#FFF8EE] hover:text-[#F23D75]"
            >
              Contact
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#F23D75] px-5 py-3 text-sm font-bold text-white shadow-sm"
            >
              Enroll Now <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
