import { ArrowUpRight, Medal } from "lucide-react";
import { coding } from "../data";
import SectionHead from "./SectionHead";

export default function Coding() {
  return (
    <section id="coding" className="section">
      <div className="wrap">
        <SectionHead num="05" kicker="Competitive programming" title="Problem solving" />
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5">
          <div className="grid sm:grid-cols-3 gap-5">
            {coding.platforms.map((p, k) => (
              <div key={p.name} className="card p-5 flex flex-col reveal" style={{ transitionDelay: `${k * 70}ms` }}>
                <span className="eyebrow">{p.name}</span>
                <span className="display font-extrabold text-[2.2rem] leading-none mt-4">{p.value}</span>
                <span className="faint text-[0.88rem] mt-2">{p.note}</span>
                {p.href && (
                  <a href={p.href} target="_blank" rel="noreferrer" className="link text-[0.86rem] mt-auto pt-4 inline-flex items-center gap-1">
                    View profile <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="card p-5 reveal">
            <span className="eyebrow">Best contest finishes</span>
            <ul className="mt-4 space-y-4">
              {coding.contests.map((c) => (
                <li key={c.contest} className="flex gap-4 items-center">
                  <span className="w-11 h-11 rounded-xl grid place-items-center shrink-0" style={{ background: "#fef3c7" }}>
                    <Medal size={20} style={{ color: "#b45309" }} aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold">
                      Rank {c.rank} <span className="faint font-normal">/ {c.of}</span>
                    </p>
                    <p className="faint text-[0.88rem]">{c.contest}</p>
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
