import { Award, ExternalLink, AlertCircle } from "lucide-react";
import { certifications } from "../data/profile";
import { SectionHeading } from "./About";
import { useReveal } from "../hooks/useReveal";

export default function Certifications() {
  const ref = useReveal();
  const isPlaceholder = (cert) =>
    cert.title.toLowerCase().includes("goes here") ||
    cert.platform.toLowerCase().includes("issuing") ||
    !cert.link;

  return (
    <section
      id="certifications"
      className="py-24 px-5 bg-gradient-to-b from-transparent via-lilac/25 to-transparent"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="06" title="Certifications" />

        <p className="mt-4 text-mist text-sm reveal">
          Certifications earned on the journey. Add verification links as you
          earn them.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <div
              key={cert.title + i}
              className="card rounded-2xl p-6 flex flex-col gap-4 reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="p-2.5 rounded-xl bg-gradient-to-br from-lav to-lilac text-lav-deep">
                  <Award size={20} />
                </span>
                {isPlaceholder(cert) && (
                  <span className="text-xs text-mist/50 italic flex items-center gap-1">
                    <AlertCircle size={11} />
                    placeholder
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-ink leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs text-lav-deep mt-0.5 font-medium">{cert.platform}</p>
                <p className="text-xs text-mist/70 mt-1">{cert.date}</p>
              </div>

              {cert.link ? (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-auto inline-flex items-center gap-1.5 text-xs text-lav-deep hover:text-ink transition-colors font-medium"
                >
                  <ExternalLink size={12} />
                  View Certificate
                </a>
              ) : (
                <p className="mt-auto text-xs text-mist/50 italic">
                  Add verification link in profile.js
                </p>
              )}
            </div>
          ))}

          {/* Add more card */}
          <div className="card rounded-2xl border-dashed p-6 flex flex-col items-center justify-center gap-3 reveal">
            <Award size={24} className="text-lav" />
            <p className="text-xs text-mist/60 text-center leading-relaxed">
              Add more certifications to{" "}
              <code className="text-lav-deep">src/data/profile.js</code>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
