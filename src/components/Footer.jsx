import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-lav/40 py-8 px-5 bg-lilac/20">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
        <p className="text-sm text-mist">
          Designed &amp; Built by{" "}
          <span className="text-gradient font-semibold">Deepika PS</span>
        </p>
        <p className="text-xs text-mist/70 flex items-center gap-1">
          Made with <Heart size={12} className="text-lav-deep fill-lav-deep" /> using React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
