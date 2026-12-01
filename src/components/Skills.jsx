import {
  Code2,
  Terminal,
  Braces,
  Coffee,
  Globe,
  Brain,
  TrendingUp,
} from "lucide-react";
import { skills } from "../data/profile";
import { SectionHeading } from "./About";
import { useReveal } from "../hooks/useReveal";

const iconMap = { Code2, Terminal, Braces, Coffee, Globe, Brain, TrendingUp };

export default function Skills() {
  const ref = useReveal();
  return (
    <section id="skills" className="py-24 px-5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="02" title="Technical Skills" />

        <p className="mt-4 text-mist text-sm reveal">
          Skills I am actively building — no inflated percentages, just honest
          progress.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {skills.map((group, gi) => {
            const GroupIcon = iconMap[group.icon] ?? Code2;
            return (
              <div
                key={group.category}
                className="card rounded-2xl p-6 reveal"
                style={{ transitionDelay: `${gi * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="p-2 rounded-xl bg-lav/30 text-lav-deep">
                    <GroupIcon size={18} />
                  </span>
                  <h3 className="font-semibold text-ink text-sm">
                    {group.category}
                  </h3>
                </div>
                {group.hint && (
                  <p className="text-xs text-mist/70 italic mb-4">
                    {group.hint}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const SIcon = iconMap[skill.icon];
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink bg-white/70 border border-lav/60 hover:border-lav-deep hover:text-lav-deep hover:bg-white transition-all duration-200 px-3 py-1.5 rounded-full shadow-sm"
                      >
                        {SIcon && <SIcon size={12} />}
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-mist/60 italic text-center reveal">
          This section grows as I learn — new languages, tools and frameworks
          will be added here over time.
        </p>
      </div>
    </section>
  );
}
