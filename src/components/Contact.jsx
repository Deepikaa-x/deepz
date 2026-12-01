import { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "../data/profile";
import { SectionHeading } from "./About";
import { useReveal } from "../hooks/useReveal";

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Opens the user's mail client with the message pre-filled.
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const isDisabled = !form.name || !form.email || !form.message;

  return (
    <section
      id="contact"
      className="py-24 px-5 bg-gradient-to-b from-transparent via-lilac/25 to-transparent"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="08" title="Contact" />

        {/* Hero line */}
        <div className="mt-8 reveal">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-ink leading-snug">
            Let&apos;s Build Something{" "}
            <span className="text-gradient">Meaningful Together.</span>
          </h3>
          <p className="text-mist mt-3 text-sm max-w-xl">
            Whether you have an opportunity, a project idea, or just want to
            say hi — my inbox is open.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-5 reveal">
            {[
              {
                icon: Mail,
                label: "Email",
                value: profile.email,
                href: `mailto:${profile.email}`,
              },
              {
                icon: GithubIcon,
                label: "GitHub",
                value: profile.github,
                href: profile.github,
                external: true,
              },
              {
                icon: LinkedinIcon,
                label: "LinkedIn",
                value: profile.linkedin,
                href: profile.linkedin,
                external: true,
              },
            ].map(({ icon: Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                className="flex items-center gap-4 card rounded-2xl p-4 group"
              >
                <span className="p-3 rounded-xl bg-lav/30 text-lav-deep group-hover:bg-lav/50 transition-colors">
                  <Icon size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-mist/70 font-medium">{label}</p>
                  <p className="text-sm text-ink group-hover:text-lav-deep transition-colors truncate font-medium">
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
            className="card rounded-2xl p-6 space-y-4 reveal"
            style={{ transitionDelay: "120ms" }}
          >
            <div>
              <label
                htmlFor="name"
                className="text-xs font-semibold text-mist mb-1 block"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className="w-full bg-white/70 border border-lav/50 focus:border-lav-deep focus:bg-white outline-none rounded-xl px-4 py-2.5 text-sm text-ink placeholder-lav-deep/40 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="text-xs font-semibold text-mist mb-1 block"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
                className="w-full bg-white/70 border border-lav/50 focus:border-lav-deep focus:bg-white outline-none rounded-xl px-4 py-2.5 text-sm text-ink placeholder-lav-deep/40 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="text-xs font-semibold text-mist mb-1 block"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
                placeholder="What's on your mind?"
                className="w-full bg-white/70 border border-lav/50 focus:border-lav-deep focus:bg-white outline-none rounded-xl px-4 py-2.5 text-sm text-ink placeholder-lav-deep/40 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isDisabled}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-lav-deep to-lav hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity text-white font-semibold px-6 py-2.5 rounded-full text-sm shadow-lg shadow-lav-deep/25"
            >
              {sent ? (
                <>
                  <CheckCircle2 size={15} />
                  Opened your mail client!
                </>
              ) : (
                <>
                  <Send size={15} />
                  Send Message
                </>
              )}
            </button>
            <p className="text-xs text-mist/60 text-center">
              This will open your default email client with the message
              pre-filled.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
