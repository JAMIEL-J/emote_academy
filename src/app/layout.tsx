import type { Metadata } from "next";
import { Nunito, Plus_Jakarta_Sans, Shantell_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const shantell = Shantell_Sans({
  variable: "--font-shantell",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Emote Academy — Elevate Your Skills With Expression",
  description:
    "Comprehensive programs in English communication, soft skills, drama techniques, and IELTS preparation. Explore More Through Expression.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${jakarta.variable} ${shantell.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFF8EE] text-[#131126]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
