import {
  GraduationCap,
  School,
  BookOpen,
  Sparkles,
  Code2,
} from "lucide-react";
import { about } from "../data/profile";
import { useReveal } from "../hooks/useReveal";

const iconMap = { GraduationCap, School, BookOpen, Sparkles, Code2 };

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="py-24 px-5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="01" title="About Me" />

        <div className="mt-14 grid lg:grid-cols-5 gap-10 items-start">
          {/* Bio */}
          <div className="lg:col-span-3 reveal">
            <p className="text-mist leading-relaxed text-base">
              {about.text}
            </p>

            <div className="mt-8 p-5 card rounded-2xl space-y-1">
              <p className="text-xs text-mist/70 uppercase tracking-wider mb-3 font-semibold">
                Quick Facts
              </p>
              {about.facts.map((fact) => {
                const Icon = iconMap[fact.icon] ?? Sparkles;
                return (
                  <div key={fact.label} className="flex items-start gap-3 py-2">
                    <span className="mt-0.5 p-1.5 rounded-lg bg-lav/30 text-lav-deep">
                      <Icon size={14} />
                    </span>
                    <div>
                      <span className="text-xs text-mist/70 font-medium block leading-none mb-0.5">
                        {fact.label}
                      </span>
                      <span className="text-sm text-ink font-medium">
                        {fact.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Summary card */}
          <div className="lg:col-span-2 reveal" style={{ transitionDelay: "120ms" }}>
            <div className="card rounded-2xl p-6 space-y-6">
              <p className="text-xs text-mist/70 uppercase tracking-wider font-semibold">
                What I&apos;m about
              </p>
              {[
                {
                  emoji: "🎯",
                  heading: "Goal-oriented",
                  text: "Aspiring to become a software developer with a focus on meaningful, real-world impact.",
                },
                {
                  emoji: "🤖",
                  heading: "AI enthusiast",
                  text: "Curious about how machine learning and AI can be applied to healthcare challenges.",
                },
                {
                  emoji: "🤝",
                  heading: "Collaborative",
                  text: "Enjoy working in teams, participating in hackathons and learning from peers.",
                },
              ].map((item) => (
                <div key={item.heading} className="flex gap-3">
                  <span className="text-xl mt-0.5">{item.emoji}</span>
                  <div>
                    <p className="text-sm font-semibold text-ink mb-0.5">
                      {item.heading}
                    </p>
                    <p className="text-xs text-mist leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ number, title }) {
  return (
    <div className="reveal">
      <p className="text-xs font-semibold text-lav-deep tracking-widest uppercase mb-2">
        {number}
      </p>
      <div className="flex items-center gap-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-ink">{title}</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-lav to-transparent max-w-xs" />
      </div>
    </div>
  );
}
