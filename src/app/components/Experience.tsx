import { experience } from "../data";
import SectionHead from "./SectionHead";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHead num="02" kicker="Experience" title="Where I work" />

        <div className="card overflow-hidden reveal">
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-5" style={{ borderBottom: "1px solid var(--line)", background: "#fbfcfe" }}>
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-xl grid place-items-center display font-extrabold text-white text-[1.3rem]" style={{ background: "#ec4899" }} aria-hidden>
                P
              </span>
              <div>
                <h3 className="display font-bold text-[1.35rem] leading-tight">{experience.company}</h3>
                <p className="faint text-[0.9rem]">
                  {experience.companyNote} · {experience.location}
                </p>
              </div>
            </div>
            <span className="chip mono !text-[0.75rem]">{experience.period}</span>
          </div>

          {/* role timeline */}
          <ol className="px-6 sm:px-8 py-7">
            {experience.roles.map((r, k) => {
              const last = k === experience.roles.length - 1;
              return (
                <li key={r.title} className="relative pl-8 pb-8 last:pb-0">
                  {!last && <span className="absolute left-[7px] top-5 bottom-0 w-px" style={{ background: "var(--line-strong)" }} aria-hidden />}
                  <span
                    className="absolute left-0 top-[6px] w-[15px] h-[15px] rounded-full"
                    style={{ background: r.current ? "var(--accent)" : "var(--panel)", border: `2px solid ${r.current ? "var(--accent)" : "var(--line-strong)"}`, boxShadow: r.current ? "0 0 0 4px var(--accent-soft)" : "none" }}
                    aria-hidden
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h4 className="display font-bold text-[1.15rem]">{r.title}</h4>
                    {r.current && <span className="pill !text-[0.72rem] !py-0.5">Current</span>}
                  </div>
                  <p className="mono faint text-[0.8rem] mt-1">{r.period}</p>
                  <p className="muted mt-3">{r.summary}</p>
                  <ul className="mt-3 space-y-2">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[0.96rem]">
                        <span className="mt-[0.62em] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--accent)" }} aria-hidden />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {r.tags.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
