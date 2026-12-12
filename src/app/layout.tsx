import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Vikash Bharti — Full-Stack Developer & Data Analytics",
  description:
    "Vikash Bharti, CSE graduate from MNNIT Allahabad and Health & Wellness Intern at Pazcare. Builds MERN-stack apps and works with data; LeetCode 1776.",
  keywords: [
    "Vikash Bharti",
    "Full Stack Developer",
    "MERN Stack",
    "Data Analytics",
    "React",
    "Node.js",
    "MNNIT Allahabad",
    "Pazcare",
  ],
  openGraph: {
    title: "Vikash Bharti — Full-Stack Developer & Data Analytics",
    description: "MERN-stack apps, data analytics and competitive programming.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
