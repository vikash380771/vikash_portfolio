import { ArrowUpRight } from "lucide-react";
import { education, achievements } from "../data";
import SectionHead from "./SectionHead";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHead num="06" kicker="Education & leadership" title="Background" />
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card p-6 reveal">
            <h3 className="eyebrow">Education</h3>
            <ul className="mt-2">
              {education.map((e, k) => (
                <li key={e.school} className="py-4" style={{ borderTop: k ? "1px solid var(--line)" : "none" }}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="font-semibold">{e.school}</p>
                    <span className="mono faint text-[0.8rem]">{e.period}</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-x-3 mt-0.5">
                    <p className="muted text-[0.94rem]">{e.degree}</p>
                    <p className="accent font-semibold text-[0.92rem]">{e.score}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6 reveal" style={{ transitionDelay: "90ms" }}>
            <h3 className="eyebrow">Leadership & achievements</h3>
            <ul className="mt-2">
              {achievements.map((a, k) => (
                <li key={a.title} className="flex gap-4 py-4" style={{ borderTop: k ? "1px solid var(--line)" : "none" }}>
                  <span className="w-7 h-7 rounded-full grid place-items-center shrink-0 text-[0.8rem] font-bold accent" style={{ background: "var(--tint)" }} aria-hidden>
                    {k + 1}
                  </span>
                  <div>
                    <p className="font-semibold">
                      {a.href ? (
                        <a href={a.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">
                          {a.title} <ArrowUpRight size={14} aria-hidden />
                        </a>
                      ) : (
                        a.title
                      )}
                    </p>
                    <p className="muted text-[0.93rem] mt-0.5">{a.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
