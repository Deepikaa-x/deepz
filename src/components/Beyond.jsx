import {
  Brain,
  HeartPulse,
  Trophy,
  Users,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { interests } from "../data/profile";
import { SectionHeading } from "./About";
import { useReveal } from "../hooks/useReveal";

const iconMap = { Brain, HeartPulse, Trophy, Users, BookOpen, Sparkles };

export default function Beyond() {
  const ref = useReveal();
  return (
    <section id="beyond" className="py-24 px-5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="07" title="Beyond Coding" />

        <p className="mt-4 text-mist text-sm reveal">
          What drives and inspires me outside of writing code.
        </p>

        <div className="mt-12 flex flex-wrap gap-4 justify-center sm:justify-start">
          {interests.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            return (
              <div
                key={item.label}
                className="card reveal inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-gradient-to-br from-white/80 to-lilac/60"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <Icon size={20} className="text-lav-deep" />
                <span className="font-medium text-sm text-ink">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
