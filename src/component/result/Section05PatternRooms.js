import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mouse, Sparkle } from "lucide-react";
import { roomStatements } from "./experienceUtils";

export default function Section05PatternRooms({ scores }) {
  const statements = roomStatements(scores);
  const [active, setActive] = useState(0);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number(entry.target.dataset.index));
          }
        });
      },
      { threshold: 0.55 }
    );
    cardRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="xp-section-5" className="relative bg-[#050505]">
      {/* sticky room header */}
      <div className="sticky top-0 z-20 bg-gradient-to-b from-[#050505] via-[#050505]/95 to-transparent">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] sm:gap-4 sm:text-[13px]">
            <span className="text-[#D9A44A]">Room 5</span>
            <span className="h-4 w-px bg-white/20" />
            <span className="hidden text-slate-300 sm:inline">Walk Into The Pattern</span>
            <span className="text-slate-300 sm:hidden">The Pattern</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9A44A] sm:text-[13px]">
              {active + 1} of {statements.length}
            </span>
            <div className="hidden items-center gap-2 sm:flex">
              {statements.map((_, index) => (
                <span
                  key={index}
                  className={`h-3 w-3 rounded-full border transition ${
                    index === active
                      ? "border-[#D9A44A] bg-[#D9A44A]"
                      : "border-white/25 bg-transparent"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* side glows for the whole room run */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-40"
        style={{ background: "linear-gradient(to right, rgba(233,190,120,0.10), transparent)" }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-40"
        style={{ background: "linear-gradient(to left, rgba(233,190,120,0.10), transparent)" }}
      />

      {statements.map(([pre, gold, post], index) => (
        <div
          key={index}
          data-index={index}
          ref={(node) => {
            cardRefs.current[index] = node;
          }}
          className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 sm:px-6"
        >
          <div
            className="w-full max-w-5xl rounded-[28px] px-6 py-14 text-center sm:rounded-[36px] sm:px-16 sm:py-20"
            style={{
              background: "linear-gradient(180deg, #FBF8EF 0%, #F6F1E2 100%)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.55), 0 0 40px rgba(217,164,74,0.08)",
            }}
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#C9962E]/40">
              <Sparkle className="h-7 w-7 text-[#C9962E]" strokeWidth={1.4} />
            </div>

            <p className="mx-auto mt-8 max-w-3xl font-serif text-[30px] font-medium leading-[1.28] text-[#1B1B20] sm:text-[44px] md:text-[52px]">
              {pre}
              <span className="text-[#BE8A2E]">{gold}</span>
              {post}
            </p>

            {/* bottom flourish */}
            <div className="relative mx-auto mt-10 h-px w-48 bg-gradient-to-r from-transparent via-[#C9962E]/60 to-transparent sm:w-64">
              <div
                className="absolute -top-[3px] left-1/2 h-[7px] w-24 -translate-x-1/2"
                style={{ background: "radial-gradient(ellipse at center, rgba(201,150,46,0.5), transparent 70%)" }}
              />
            </div>
          </div>

          {index < statements.length - 1 && (
            <div className="mt-8 flex items-center gap-3 text-[#D9A44A]">
              <Mouse className="h-5 w-5" strokeWidth={1.6} />
              <span className="text-[12px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
            </div>
          )}
          {index < statements.length - 1 && (
            <ChevronDown className="mt-2 h-5 w-5 text-[#D9A44A]/80" />
          )}
        </div>
      ))}
    </section>
  );
}
