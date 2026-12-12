"use client";
import { useEffect, useState } from "react";
import { ArrowRight, FileText, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { profile, stats, experience, education } from "../data";
import Avatar from "./Avatar";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

function useRotatingRole(roles: string[]) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = roles[i];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === full) t = setTimeout(() => setDeleting(true), 2200);
    else if (deleting && text.length > 0) t = setTimeout(() => setText(text.slice(0, -1)), 35);
    else if (deleting && text.length === 0)
      t = setTimeout(() => {
        setDeleting(false);
        setI((i + 1) % roles.length);
      }, 250);
    else t = setTimeout(() => setText(full.slice(0, text.length + 1)), 70);
    return () => clearTimeout(t);
  }, [text, deleting, i, roles]);
  return text;
}

export default function Hero() {
  const role = useRotatingRole(profile.roles);
  const current = experience.roles.find((r) => r.current) ?? experience.roles[0];

  return (
    <section id="top" className="relative overflow-hidden pt-12 sm:pt-20 pb-6">
      <div className="grid-bg absolute inset-0 -top-[68px] pointer-events-none" aria-hidden />

      <div className="wrap relative">
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-12 items-center">
          <div className="reveal">
            <span className="pill">
              <span className="dot" aria-hidden /> Open to full-time roles
            </span>
            <h1 className="display font-extrabold mt-6 text-[2.6rem] sm:text-[3.6rem]">
              Hi, I&apos;m <span className="accent">{profile.name}</span>
            </h1>
            <p className="mono text-[1.05rem] sm:text-[1.2rem] mt-4 muted min-h-[1.8em]" aria-label={profile.roles.join(", ")}>
              <span aria-hidden>
                {role}
                <span className="caret" />
              </span>
            </p>
            <p className="text-[1.08rem] muted mt-5 max-w-[58ch]">{profile.tagline}</p>

            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#projects" className="btn btn-primary">
                View my work <ArrowRight size={16} />
              </a>
              <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn">
                <FileText size={16} /> Résumé
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn" aria-label="GitHub">
                <GitHubIcon size={17} />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn" aria-label="LinkedIn">
                <LinkedInIcon size={17} />
              </a>
            </div>
          </div>

          {/* profile card */}
          <div className="reveal" style={{ transitionDelay: "120ms" }}>
            <div className="card p-6 sm:p-7 max-w-[420px] lg:ml-auto">
              <div className="flex items-center gap-4">
                <Avatar size={72} />
                <div>
                  <p className="display font-bold text-[1.2rem]">{profile.name}</p>
                  <p className="faint text-[0.9rem]">Full-Stack · Data Analytics</p>
                </div>
              </div>
              <ul className="mt-6 space-y-3.5 text-[0.94rem]">
                <li className="flex gap-3">
                  <Briefcase size={18} className="accent shrink-0 mt-0.5" aria-hidden />
                  <span>
                    {current.title} <span className="faint">at</span> <strong className="font-semibold">{experience.company}</strong>
                  </span>
                </li>
                <li className="flex gap-3">
                  <GraduationCap size={18} className="accent shrink-0 mt-0.5" aria-hidden />
                  <span>
                    B.Tech CSE <span className="faint">·</span> MNNIT Allahabad <span className="faint">· {education[0].period.replace(" — ", "–")}</span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <MapPin size={18} className="accent shrink-0 mt-0.5" aria-hidden />
                  <span>{profile.location}</span>
                </li>
              </ul>
              <div className="mt-6 pt-5 flex flex-wrap gap-1.5" style={{ borderTop: "1px solid var(--line)" }}>
                {["React", "Node.js", "MongoDB", "Python", "SQL", "C++"].map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* stats */}
        <ul className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, k) => (
            <li key={s.label} className="card px-5 py-5 reveal" style={{ transitionDelay: `${k * 70}ms` }}>
              <p className="display font-extrabold text-[1.9rem] sm:text-[2.2rem] leading-none">{s.value}</p>
              <p className="faint text-[0.88rem] mt-2 leading-snug">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
