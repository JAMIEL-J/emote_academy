"use client";

import { useState, type FormEvent } from "react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHeader } from "@/components/InnerPageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CONTACT_INFO } from "@/data/emoteHomeData";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar />

      <InnerPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title="Connect With Us"
        subtitle="Feel free to contact us with any questions or program inquiries. We appreciate your interest and look forward to hearing from you."
      />

      {/* Exact Kiddoz 2-Column Contact Section */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Contact Information + Map */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div>
              <h2 className="text-3xl font-extrabold text-[#131126] sm:text-4xl">
                Contact Information
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4E5066] sm:text-base">
                Our friendly team is ready to assist you with admissions, programs, and
                batch schedules.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-black/8 bg-[#FFFDF9] p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F23D75]">
                  📍 Address
                </p>
                <p className="mt-1 text-sm font-medium text-[#131126]">{CONTACT_INFO.address}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F23D75]">
                  ✉️ Email
                </p>
                <p className="mt-1 text-sm font-medium text-[#131126]">{CONTACT_INFO.email}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F23D75]">
                  📞 Phone Numbers
                </p>
                <p className="mt-1 text-sm font-medium text-[#131126]">
                  +91-99940 66902, +91-95002 96424
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F23D75]">
                  ⏰ Opening Hours
                </p>
                <p className="mt-1 text-sm text-[#4E5066]">
                  Monday – Friday: 9:00 A.M – 6:30 P.M
                </p>
                <p className="text-sm text-[#4E5066]">Saturday: 9:00 A.M – 7:00 P.M</p>
                <p className="text-sm text-[#4E5066]">Sunday: Closed</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border-2 border-dashed border-[#1CA7C9] bg-[#FFF8EE] p-2">
              <iframe
                title="Emote Academy Location Map"
                src="https://maps.google.com/maps?q=A29/1,%20East%20street%20Thiruvappur,%20Pudukkottai%20-%20622%20003&t=m&z=13&ie=UTF8&output=embed"
                className="h-60 w-full rounded-2xl border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: Kiddoz Cream Rounded Form Card */}
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] bg-[#FFF8EE] p-5 shadow-xs sm:rounded-[32px] sm:p-8 lg:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-[#131126]">Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="mt-2 w-full rounded-2xl bg-white px-4 py-3.5 text-sm text-[#131126] outline-none ring-1 ring-black/8 transition focus:ring-2 focus:ring-[#F23D75]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#131126]">Last name</label>
                  <input
                    type="text"
                    placeholder="Your last name"
                    className="mt-2 w-full rounded-2xl bg-white px-4 py-3.5 text-sm text-[#131126] outline-none ring-1 ring-black/8 transition focus:ring-2 focus:ring-[#F23D75]"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-[#131126]">Your email *</label>
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    className="mt-2 w-full rounded-2xl bg-white px-4 py-3.5 text-sm text-[#131126] outline-none ring-1 ring-black/8 transition focus:ring-2 focus:ring-[#F23D75]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#131126]">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Enter Your 10-Digit"
                    className="mt-2 w-full rounded-2xl bg-white px-4 py-3.5 text-sm text-[#131126] outline-none ring-1 ring-black/8 transition focus:ring-2 focus:ring-[#F23D75]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-sm font-bold text-[#131126]">Message</label>
                <textarea
                  rows={5}
                  placeholder="Enter your message"
                  className="mt-2 w-full rounded-2xl bg-white px-4 py-3.5 text-sm text-[#131126] outline-none ring-1 ring-black/8 transition focus:ring-2 focus:ring-[#F23D75]"
                />
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F23D75] px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:scale-[1.03] hover:bg-[#d92b62] cursor-pointer"
                >
                  Submit Message <span aria-hidden="true">↗</span>
                </button>
                {submitted && (
                  <p className="text-sm font-bold text-[#00796B]">
                    Thank you! We&apos;ll get back to you soon.
                  </p>
                )}
              </div>
            </form>
          </div>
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
