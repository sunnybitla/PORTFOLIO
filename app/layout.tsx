import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sunnie Bitla | Software Engineer | Founder | Full Stack Developer",
  description:
    "Software Developer, Startup Founder, and Computer Science Student building AI, Full Stack, and Cloud-based solutions.",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "AI Developer",
    "Startup Founder",
    "React Developer",
    "Node.js Developer",
    "FastAPI Developer",
    "Portfolio Website",
  ],
  openGraph: {
    title: "Sunnie Bitla | Software Engineer | Founder | Full Stack Developer",
    description:
      "Software Developer, Startup Founder, and Computer Science Student building AI, Full Stack, and Cloud-based solutions.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0e27] text-white">{children}</body>
    </html>
  );
}
