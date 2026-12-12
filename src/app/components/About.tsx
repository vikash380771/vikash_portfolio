import { Code2, BarChart3, Trophy } from "lucide-react";
import { profile } from "../data";
import SectionHead from "./SectionHead";

const icons = [Code2, BarChart3, Trophy];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead num="01" kicker="About" title="A little about me" />
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10">
          <div className="space-y-4 text-[1.05rem] muted reveal">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="space-y-4">
            {profile.focus.map((f, k) => {
              const Icon = icons[k];
              return (
                <li key={f.title} className="card p-5 flex gap-4 reveal" style={{ transitionDelay: `${k * 80}ms` }}>
                  <span className="w-10 h-10 rounded-xl grid place-items-center shrink-0" style={{ background: "var(--tint)" }}>
                    <Icon size={19} className="accent" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold">{f.title}</p>
                    <p className="faint text-[0.93rem] mt-0.5">{f.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
