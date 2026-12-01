import {
  ExternalLink,
  Layers,
  UserCheck,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { projects } from "../data/profile";
import { SectionHeading } from "./About";
import { useReveal } from "../hooks/useReveal";

const statusMeta = {
  "In Progress": {
    color: "text-amber-600 bg-amber-100/70 border-amber-300/60",
    icon: Loader2,
    animate: "animate-spin",
  },
  Completed: {
    color: "text-emerald-600 bg-emerald-100/70 border-emerald-300/60",
    icon: CheckCircle2,
    animate: "",
  },
};

export default function Projects() {
  const ref = useReveal();
  return (
    <section id="projects" className="py-24 px-5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="04" title="Projects" />

        <p className="mt-4 text-mist text-sm reveal">
          Real projects, honest progress — no invented features or fake
          outcomes.
        </p>

        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          {projects.map((p, i) => {
            const meta = statusMeta[p.status] ?? statusMeta["In Progress"];
            const StatusIcon = meta.icon;
            return (
              <article
                key={p.title}
                className="card rounded-3xl overflow-hidden flex flex-col reveal"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Image / placeholder */}
                <div className="relative bg-gradient-to-br from-lilac via-lav/40 to-lav-deep/25 h-44 flex items-center justify-center overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.title} preview`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-lav-deep/70">
                    <Layers size={34} />
                    <span className="text-xs font-medium">
                      Project preview coming soon
                    </span>
                  </div>

                  {/* Status badge */}
                  <span
                    className={`absolute top-3 right-3 inline-flex items-center gap-1.5 text-xs font-semibold border px-2.5 py-1 rounded-full ${meta.color}`}
                  >
                    <StatusIcon size={11} className={meta.animate} />
                    {p.status}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-ink leading-snug">
                      {p.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <span className="text-xs text-lav-deep font-medium">
                        🏷 {p.domain}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-mist">
                        <UserCheck size={12} />
                        {p.role}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-mist leading-relaxed">
                    {p.description}
                  </p>

                  {/* Tech stack */}
                  <div>
                    <p className="text-xs font-semibold text-mist/70 uppercase tracking-wider mb-2">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {p.techStack.map((t) => (
                        <span
                          key={t}
                          className="text-xs text-ink bg-lav/20 border border-lav/50 px-2.5 py-1 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contributions */}
                  <div>
                    <p className="text-xs font-semibold text-mist/70 uppercase tracking-wider mb-2">
                      My Contributions
                    </p>
                    <ul className="space-y-1">
                      {p.contributions.map((c) => (
                        <li key={c} className="text-xs text-mist flex gap-2">
                          <span className="text-lav-deep mt-0.5">▸</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-2 mt-auto">
                    {p.github ? (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-xs text-ink hover:text-lav-deep border border-lav hover:border-lav-deep transition-colors px-3 py-1.5 rounded-full bg-white/60"
                      >
                        <GithubIcon size={13} />
                        GitHub
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-mist/50 border border-lav/40 px-3 py-1.5 rounded-full cursor-not-allowed">
                        <GithubIcon size={13} />
                        GitHub (coming soon)
                      </span>
                    )}
                    {p.demo ? (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-xs text-ink hover:text-lav-deep border border-lav hover:border-lav-deep transition-colors px-3 py-1.5 rounded-full bg-white/60"
                      >
                        <ExternalLink size={13} />
                        Live Demo
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-mist/50 border border-lav/40 px-3 py-1.5 rounded-full cursor-not-allowed">
                        <ExternalLink size={13} />
                        Demo (coming soon)
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Placeholder for next project */}
          <div
            className="card rounded-3xl border-dashed p-8 flex flex-col items-center justify-center gap-3 reveal"
            style={{ transitionDelay: "200ms" }}
          >
            <div className="w-12 h-12 rounded-full border-2 border-dashed border-lav flex items-center justify-center text-lav-deep text-xl">
              +
            </div>
            <p className="text-sm text-mist font-medium">Next project</p>
            <p className="text-xs text-mist/60 text-center">
              Add a new project object to{" "}
              <code className="text-lav-deep">src/data/profile.js</code>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
