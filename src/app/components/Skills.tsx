import { skills, coreCS } from "../data";
import SectionHead from "./SectionHead";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead num="04" kicker="Skills" title="My toolkit" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((g, k) => (
            <div key={g.group} className="card p-5 reveal" style={{ transitionDelay: `${(k % 3) * 70}ms` }}>
              <h3 className="eyebrow">{g.group}</h3>
              <div className="flex flex-wrap gap-2 mt-4">
                {g.items.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-lg text-[0.9rem] font-medium" style={{ background: "#f8fafc", border: "1px solid var(--line)" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="card p-5 mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 reveal">
          <span className="eyebrow">Core CS</span>
          {coreCS.map((c) => (
            <span key={c} className="font-medium text-[0.93rem]">{c}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
