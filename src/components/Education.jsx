import { GraduationCap, CalendarDays, Building2 } from "lucide-react";
import { education } from "../data/profile";
import { SectionHeading } from "./About";
import { useReveal } from "../hooks/useReveal";

export default function Education() {
  const ref = useReveal();
  return (
    <section id="education" className="py-24 px-5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="05" title="Education" />

        <div className="mt-12 relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-lav-deep/60 via-lav to-transparent hidden sm:block" />

          {education.map((edu, i) => (
            <div
              key={edu.degree}
              className="relative pl-0 sm:pl-16 reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Timeline dot */}
              <div className="hidden sm:flex absolute left-0 top-6 w-10 h-10 rounded-full bg-gradient-to-br from-lav-deep to-lav items-center justify-center shadow-lg shadow-lav-deep/30">
                <GraduationCap size={18} className="text-white" />
              </div>

              <div className="card rounded-3xl p-7">
                <div className="flex flex-wrap items-start gap-4 justify-between">
                  <div>
                    <h3 className="text-base font-bold text-ink mb-1">{edu.degree}</h3>
                    <div className="flex items-center gap-2 text-sm text-mist">
                      <Building2 size={13} className="text-lav-deep" />
                      {edu.school}
                    </div>
                    <div className="text-xs text-mist/70 mt-0.5 ml-5">{edu.board}</div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-lav-deep bg-lav/25 border border-lav px-3 py-1 rounded-full">
                    <CalendarDays size={11} />
                    {edu.period}
                  </span>
                </div>

                {edu.note && (
                  <p className="mt-4 text-sm text-mist italic border-l-2 border-lav pl-3">
                    {edu.note}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
