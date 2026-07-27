import { ArrowDown } from "lucide-react";
import { scrollToSection } from "./experienceUtils";

export default function Section04PatternIntro() {
  return (
    <section
      id="xp-section-4"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 py-20"
    >
      {/* side glows */}
      <div
        className="pointer-events-none absolute -left-40 top-1/2 h-[560px] w-[360px] -translate-y-1/2"
        style={{ background: "radial-gradient(ellipse at left center, rgba(233,190,120,0.20), transparent 65%)" }}
      />
      <div
        className="pointer-events-none absolute -right-40 top-1/2 h-[560px] w-[360px] -translate-y-1/2"
        style={{ background: "radial-gradient(ellipse at right center, rgba(233,190,120,0.14), transparent 65%)" }}
      />
      {/* faint arcs */}
      <div className="pointer-events-none absolute -left-64 top-1/2 h-[900px] w-[600px] -translate-y-1/2 rounded-full border border-[#D9A44A]/10" />
      <div className="pointer-events-none absolute -right-64 top-1/2 h-[900px] w-[600px] -translate-y-1/2 rounded-full border border-[#D9A44A]/10" />

      <div className="text-center">
        <h2 className="font-serif text-[56px] font-medium leading-[1.04] text-[#F5F1E8] sm:text-[80px] md:text-[92px]">
          Walk Into
          <span className="block text-[#D9A44A]">The Pattern</span>
        </h2>

        {/* glowing divider */}
        <div className="relative mx-auto mt-10 h-px w-64 bg-gradient-to-r from-transparent via-[#D9A44A]/80 to-transparent sm:w-80">
          <div
            className="absolute -top-[4px] left-1/2 h-[9px] w-40 -translate-x-1/2"
            style={{ background: "radial-gradient(ellipse at center, rgba(240,210,144,0.7), transparent 70%)" }}
          />
        </div>

        <p className="mt-12 text-[22px] font-medium text-[#F5F1E8] sm:text-[26px]">
          Let&rsquo;s connect the dots.
        </p>

        <p className="mt-6 text-[15px] leading-[1.8] text-slate-400 sm:text-[17px]">
          The observations you&rsquo;ve seen so far are not isolated.
          <br />
          Together, they begin to tell a coherent story.
        </p>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection("xp-section-5")}
        className="absolute bottom-10 flex flex-col items-center gap-3"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9A44A]/60 text-[#D9A44A] transition hover:bg-[#D9A44A]/10">
          <ArrowDown className="h-5 w-5" />
        </span>
        <span className="text-[12px] font-semibold uppercase tracking-[0.3em] text-[#D9A44A]">
          Scroll
        </span>
      </button>
    </section>
  );
}
