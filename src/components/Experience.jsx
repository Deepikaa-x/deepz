import {
  Briefcase,
  CalendarDays,
  MapPin,
  Cpu,
  Trophy,
  ChevronRight,
} from "lucide-react";
import { workExperience } from "../data/profile";
import { SectionHeading } from "./About";
import { useReveal } from "../hooks/useReveal";

export default function Experience() {
  const ref = useReveal();
  return (
    <section
      id="experience"
      className="py-24 px-5 bg-gradient-to-b from-transparent via-lilac/25 to-transparent"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="03" title="Work Experience" />

        <div className="mt-12 relative">
          {/* Vertical accent line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-lav-deep/60 via-lav to-transparent hidden sm:block" />

          {workExperience.map((job, i) => (
            <div
              key={job.company}
              className="relative pl-0 sm:pl-16 mb-8 last:mb-0 reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Timeline dot */}
              <div className="hidden sm:flex absolute left-0 top-6 w-10 h-10 rounded-full bg-gradient-to-br from-lav-deep to-lav items-center justify-center shadow-lg shadow-lav-deep/30">
                <Briefcase size={17} className="text-white" />
              </div>

              {/* Card */}
              <div className="card rounded-3xl p-7 sm:p-8">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-4">
                    {/* Company monogram */}
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-lav-deep to-lav text-white font-extrabold text-lg flex items-center justify-center shadow-md shadow-lav-deep/25">
                      {job.logo ? (
                        <img src={job.logo} alt={job.company} className="w-full h-full object-contain rounded-2xl" />
                      ) : (
                        job.company.charAt(0)
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-ink">{job.company}</h3>
                      <p className="text-sm text-lav-deep font-semibold">{job.role}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 items-start sm:items-end">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink bg-lav/25 border border-lav px-3 py-1 rounded-full">
                      <CalendarDays size={11} />
                      {job.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-mist">
                      <MapPin size={11} />
                      {job.location}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-5 text-sm text-mist leading-relaxed">
                  {job.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-6 mt-6">
                  {/* Responsibilities */}
                  <div>
                    <p className="text-xs font-semibold text-mist/70 uppercase tracking-wider mb-2.5">
                      Responsibilities
                    </p>
                    <ul className="space-y-1.5">
                      {job.responsibilities.map((r) => (
                        <li key={r} className="text-xs text-mist flex gap-2 leading-relaxed">
                          <ChevronRight size={12} className="text-lav-deep shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  <div>
                    <p className="text-xs font-semibold text-mist/70 uppercase tracking-wider mb-2.5">
                      Achievements
                    </p>
                    <ul className="space-y-1.5">
                      {job.achievements.map((a) => (
                        <li key={a} className="text-xs text-mist flex gap-2 leading-relaxed">
                          <Trophy size={12} className="text-lav-deep shrink-0 mt-0.5" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-6">
                  <p className="text-xs font-semibold text-mist/70 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Cpu size={12} />
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-xs text-lav-deep font-medium bg-lav/20 border border-lav/50 px-3 py-1 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-mist/60 italic text-center reveal">
          Details for this role are editable in{" "}
          <code className="text-lav-deep">src/data/profile.js</code> and will be
          filled in as they are confirmed.
        </p>
      </div>
    </section>
  );
}
