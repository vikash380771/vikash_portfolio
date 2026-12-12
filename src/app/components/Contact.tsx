"use client";
import { useState } from "react";
import { Copy, Check, Mail, FileText } from "lucide-react";
import { profile } from "../data";
import SectionHead from "./SectionHead";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "./BrandIcons";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { label: "GitHub", href: profile.links.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedInIcon },
    { label: "LeetCode", href: profile.links.leetcode, Icon: LeetCodeIcon },
  ];

  return (
    <section id="contact" className="section pb-0">
      <div className="wrap">
        <SectionHead num="07" kicker="Contact" title="Let's work together" />

        <div className="card p-7 sm:p-12 text-center reveal" style={{ background: "linear-gradient(180deg, #ffffff 0%, #f5f7ff 100%)" }}>
          <p className="display font-bold text-[1.6rem] sm:text-[2rem] max-w-[24ch] mx-auto">
            Looking for a developer who also understands the data?
          </p>
          <p className="muted mt-4 max-w-[52ch] mx-auto">
            I&apos;m open to full-time roles in software development and data analytics. Drop me a line.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <Mail size={16} /> Email me
            </a>
            <button onClick={copy} className="btn" aria-live="polite">
              {copied ? <Check size={16} className="accent" /> : <Copy size={16} />}
              <span>{copied ? "Copied!" : profile.email}</span>
            </button>
          </div>

          <ul className="flex flex-wrap justify-center gap-2 mt-6">
            {links.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="btn btn-sm">
                  <Icon size={15} /> {label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-sm">
                <FileText size={15} /> Résumé (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <footer className="mt-20" style={{ borderTop: "1px solid var(--line)", background: "var(--panel)" }}>
        <div className="wrap flex flex-wrap justify-between gap-2 py-6 faint text-[0.86rem]">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with Next.js &amp; Tailwind CSS</span>
        </div>
      </footer>
    </section>
  );
}
