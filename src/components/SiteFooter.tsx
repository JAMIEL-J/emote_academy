import Link from "next/link";
import { CONTACT_INFO } from "@/data/emoteHomeData";

export function SiteFooter() {
  return (
    <footer className="w-full bg-[#FFF8EE] pt-14 pb-10">
      {/* Join CTA Banner with Pinned Tilted Photos */}
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-16 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="relative hidden justify-center lg:col-span-3 lg:flex">
          <div className="relative -rotate-6 rounded-2xl border-4 border-[#F23D75] bg-white p-1 shadow-md">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl">📍</span>
            <img
              src="/images/img_20230414_101055-m5KLlDLp7rIQyyN6.jpg"
              alt="Emote Workshop"
              className="h-36 w-36 rounded-xl object-cover"
            />
          </div>
        </div>

        <div className="text-center lg:col-span-6">
          <p className="font-hand text-2xl font-bold text-[#F23D75]">🎭 Join Emote Academy</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[#131126] sm:text-5xl">
            Start Your Expressive Journey Today
          </h2>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#F23D75] px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:scale-[1.03] hover:bg-[#d92b62]"
            >
              Enroll Now <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="relative hidden justify-center lg:col-span-3 lg:flex">
          <div className="relative rotate-3 rounded-2xl border-4 border-[#1CA7C9] bg-white p-1 shadow-md">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl">📍</span>
            <img
              src="/images/img_20230414_111100-dJo5eO5l5XUREL0D.jpg"
              alt="Emote Students"
              className="h-40 w-44 rounded-xl object-cover"
            />
          </div>
        </div>
      </div>

      {/* Dashed Pink Divider */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="border-t-2 border-dashed border-[#F23D75]/45" />
      </div>

      {/* Exact Kiddoz 4-Column Footer */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-8 md:grid-cols-12 lg:px-12">
        <div className="border-[#F23D75]/45 md:col-span-4 md:border-r-2 md:border-dashed md:pr-8">
          <img
            src="/images/emote-logo-cropped.png"
            alt="Emote Academy"
            className="h-12 w-auto object-contain"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4E5066]">
            Unleash Potential, Express Brilliance – Comprehensive programs in English
            communication, soft skills, and drama techniques.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {/* Facebook */}
            <a
              href={CONTACT_INFO.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#131126] text-white transition hover:scale-105 hover:bg-[#F23D75]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href={CONTACT_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#131126] text-white transition hover:scale-105 hover:bg-[#F23D75]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href={CONTACT_INFO.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#131126] text-white transition hover:scale-105 hover:bg-[#F23D75]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href={CONTACT_INFO.socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#131126] text-white transition hover:scale-105 hover:bg-[#F23D75]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.96 1.38-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.04.9 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.65-.07.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.69-.17 1.37z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="border-[#F23D75]/45 md:col-span-2 md:border-r-2 md:border-dashed md:pr-6">
          <h3 className="text-sm font-extrabold text-[#131126]">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#4E5066]">
            <li><Link href="/" className="hover:text-[#F23D75]">Home</Link></li>
            <li><Link href="/programs" className="hover:text-[#F23D75]">Programs</Link></li>
            <li><Link href="/communication" className="hover:text-[#F23D75]">Communication</Link></li>
            <li><Link href="/gallery" className="hover:text-[#F23D75]">Gallery</Link></li>
            <li><Link href="/contact" className="hover:text-[#F23D75]">Contact Us</Link></li>
          </ul>
        </div>

        <div className="border-[#F23D75]/45 md:col-span-3 md:border-r-2 md:border-dashed md:pr-6">
          <h3 className="text-sm font-extrabold text-[#131126]">Get in Touch</h3>
          <div className="mt-4 space-y-3 text-sm text-[#4E5066]">
            <div>
              <p className="font-bold text-[#131126]">✉️ Email:</p>
              <p className="break-all">{CONTACT_INFO.email}</p>
            </div>
            <div>
              <p className="font-bold text-[#131126]">📞 Phone:</p>
              <p>{CONTACT_INFO.phone}</p>
            </div>
            <div>
              <p className="font-bold text-[#131126]">⏰ Hours:</p>
              <p>Mon – Sat | 9 AM – 7 PM</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-sm font-extrabold text-[#131126]">📍 Visit Us</h3>
          <div className="mt-4 text-sm leading-relaxed text-[#4E5066]">
            <p className="font-bold text-[#131126]">Address</p>
            <p className="mt-1">{CONTACT_INFO.address}</p>
          </div>
        </div>
      </div>

      {/* Bottom Dashed Divider + Copyright */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-3 border-t-2 border-dashed border-[#F23D75]/45 pt-6 text-xs text-[#4E5066] sm:flex-row">
          <p>© 2025 Emote Academy. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:text-[#F23D75]">Privacy Policy</Link>
            <span>|</span>
            <Link href="/contact" className="hover:text-[#F23D75]">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
