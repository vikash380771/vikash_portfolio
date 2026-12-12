"use client";
import { useState } from "react";
import { ArrowUpRight, Users, FlaskConical, Layers } from "lucide-react";
import { projects, profile, type Project } from "../data";
import SectionHead from "./SectionHead";
import { GitHubIcon } from "./BrandIcons";

const filters = ["All", "Full-Stack", "Backend"] as const;

function Links({ p }: { p: Project }) {
  if (!p.live && !p.code) return <span className="faint text-[0.86rem]">Academic research project</span>;
  return (
    <div className="flex flex-wrap gap-2">
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
          Live demo <ArrowUpRight size={14} />
        </a>
      )}
      {p.code && (
        <a href={p.code} target="_blank" rel="noreferrer" className="btn btn-sm">
          <GitHubIcon size={14} /> Code
        </a>
      )}
    </div>
  );
}

function Meta({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 faint text-[0.8rem]">
      {p.period && <span className="mono">{p.period}</span>}
      {p.team && (
        <span className="inline-flex items-center gap-1">
          <Users size={13} aria-hidden /> Team project
        </span>
      )}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured && (filter === "All" || p.category === filter));

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead num="03" kicker="Projects" title="Things I've built" />

        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((p, k) => {
            const Icon = p.category === "ML Research" ? FlaskConical : Layers;
            return (
              <article key={p.name} className="card card-hover p-6 sm:p-7 flex flex-col reveal" style={{ transitionDelay: `${k * 90}ms` }}>
                <div className="flex items-start justify-between gap-4">
                  <span className="w-11 h-11 rounded-xl grid place-items-center" style={{ background: "var(--tint)" }}>
                    <Icon size={20} className="accent" aria-hidden />
                  </span>
                  <span className="pill !text-[0.72rem]">Featured · {p.category}</span>
                </div>
                <h3 className="display font-bold text-[1.4rem] mt-5">{p.name}</h3>
                <p className="faint text-[0.92rem] mt-0.5">{p.tagline}</p>
                <div className="mt-2"><Meta p={p} /></div>
                <p className="muted mt-4">{p.description}</p>
                <ul className="mt-3 space-y-2 text-[0.94rem]">
                  {p.points?.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-[0.62em] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--accent)" }} aria-hidden />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
                <div className="mt-auto pt-6"><Links p={p} /></div>
              </article>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-14 mb-6 reveal">
          <h3 className="display font-bold text-[1.35rem]">More projects</h3>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button key={f} className="tab" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((p) => (
            <article key={p.name} className="card card-hover p-5 flex flex-col" style={{ animation: "fadeIn .3s ease" }}>
              <div className="flex items-center justify-between gap-2">
                <span className="chip !text-[0.7rem]">{p.category}</span>
                <Meta p={p} />
              </div>
              <h4 className="display font-bold text-[1.12rem] mt-4">{p.name}</h4>
              <p className="faint text-[0.88rem]">{p.tagline}</p>
              <p className="text-[0.94rem] muted mt-3">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
              <div className="mt-auto pt-5"><Links p={p} /></div>
            </article>
          ))}
          {rest.length === 0 && <p className="faint">Nothing here yet.</p>}
        </div>

        <p className="text-center mt-10 reveal muted">
          More on <a href={profile.links.github} target="_blank" rel="noreferrer" className="link">github.com/vikash380771</a>
        </p>
      </div>
    </section>
  );
}
