import { Download, ArrowDown, Sparkles, Heart, Star } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-5 pt-24 pb-16"
    >
      {/* ── Lavender gradient backdrop ── */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-lilac via-cream to-lav/30"
      />
      {/* soft glow blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-lav/40 blur-[110px] animate-[drift_9s_ease-in-out_infinite]" />
        <div className="absolute top-32 right-[-120px] w-[440px] h-[440px] rounded-full bg-lav-deep/20 blur-[100px] animate-[drift_11s_ease-in-out_infinite_1.5s]" />
        <div className="absolute bottom-[-80px] left-1/3 w-[360px] h-[360px] rounded-full bg-lilac/60 blur-[90px]" />
      </div>

      {/* ── Floating decorative elements ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden sm:block">
        <Sparkles
          size={22}
          className="absolute top-[22%] left-[8%] text-lav-deep/50 animate-[float_5s_ease-in-out_infinite]"
        />
        <Star
          size={16}
          className="absolute top-[30%] right-[10%] text-lav-deep/40 animate-[float_7s_ease-in-out_infinite_1s]"
        />
        <Heart
          size={18}
          className="absolute bottom-[28%] left-[12%] text-lav/70 animate-[float_6s_ease-in-out_infinite_0.5s]"
        />
        <Sparkles
          size={14}
          className="absolute bottom-[35%] right-[8%] text-lav/80 animate-[float_8s_ease-in-out_infinite_2s]"
        />
        <span className="absolute top-[55%] left-[5%] w-3 h-3 rounded-full bg-lav/60 animate-[drift_8s_ease-in-out_infinite]" />
        <span className="absolute top-[15%] left-[45%] w-2 h-2 rounded-full bg-lav-deep/40 animate-[drift_10s_ease-in-out_infinite_1s]" />
        <span className="absolute bottom-[20%] right-[20%] w-2.5 h-2.5 rounded-full bg-lilac animate-[drift_7s_ease-in-out_infinite_0.5s]" />
      </div>

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-5 gap-14 items-center relative z-10">
        {/* Text */}
        <div className="lg:col-span-3 space-y-7">
          <p
            className="text-sm font-semibold text-lav-deep tracking-widest uppercase hero-fade"
            style={{ animationDelay: "0.05s" }}
          >
            ✦ Welcome to my portfolio
          </p>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-ink hero-fade"
            style={{ animationDelay: "0.15s" }}
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient">{profile.name}</span>
          </h1>

          <p
            className="text-mist text-lg font-medium hero-fade"
            style={{ animationDelay: "0.25s" }}
          >
            {profile.role}
          </p>

          <p
            className="text-mist/90 text-base leading-relaxed max-w-xl hero-fade"
            style={{ animationDelay: "0.35s" }}
          >
            &ldquo;{profile.tagline}&rdquo;
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-3 hero-fade"
            style={{ animationDelay: "0.45s" }}
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-lav-deep to-lav hover:opacity-90 transition-opacity text-white font-semibold px-6 py-2.5 rounded-full text-sm shadow-lg shadow-lav-deep/30 hover:-translate-y-0.5 transform duration-200"
            >
              Explore My Work
              <ArrowDown size={15} />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-lav hover:border-lav-deep hover:text-lav-deep text-ink font-semibold px-6 py-2.5 rounded-full text-sm transition-all duration-200 shadow-sm"
            >
              <Download size={15} />
              Download Resume
            </a>
          </div>

          {/* Social */}
          <div
            className="flex gap-3 hero-fade"
            style={{ animationDelay: "0.55s" }}
          >
            {[
              { Icon: GithubIcon, href: profile.github, label: "GitHub profile" },
              { Icon: LinkedinIcon, href: profile.linkedin, label: "LinkedIn profile" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="text-mist hover:text-lav-deep transition-colors p-2.5 rounded-xl hover:bg-white/70 border border-transparent hover:border-lav/60"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Profile image */}
        <div className="lg:col-span-2 flex justify-center lg:justify-end">
          <div className="relative animate-[float_6s_ease-in-out_infinite]">
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-lav via-lilac to-lav-deep blur-2xl opacity-50 scale-110" />
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-4 border-white/80 shadow-2xl shadow-lav-deep/30">
              <img
                src={profile.image}
                alt="Deepika PS — profile photo"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              {/* Fallback initials */}
              <div
                className="absolute inset-0 items-center justify-center bg-gradient-to-br from-lav to-lav-deep text-5xl font-extrabold text-white"
                style={{ display: "none" }}
              >
                DP
              </div>
            </div>

            {/* Status badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white/85 backdrop-blur-md border border-lav text-xs text-lav-deep font-semibold px-3 py-1 rounded-full whitespace-nowrap shadow-md">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
              Open to opportunities
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-lav-deep/60 text-xs animate-bounce z-10">
        <ArrowDown size={16} />
        <span>Scroll</span>
      </div>

      <style>{`
        .hero-fade {
          opacity: 0;
          animation: heroFade 0.8s ease forwards;
        }
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
