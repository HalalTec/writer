import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Mouse, Sparkle } from "lucide-react";

const clamp = (value, minimum, maximum) =>
  Math.min(Math.max(value, minimum), maximum);

export default function Section05PatternRooms({ title, expanded }) {
  const cards = [
    { type: "intro" },
    ...(expanded || []).map((statement) => ({ type: "statement", statement })),
  ];
  const sectionRef = useRef(null);
  const touchRef = useRef(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const lastIndex = Math.max(cards.length - 1, 0);

  const updateFromScroll = useCallback(() => {
    const section = sectionRef.current;
    if (!section || !lastIndex) {
      setActive(0);
      setProgress(0);
      return;
    }

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    const nextProgress = clamp((window.scrollY - sectionTop) / travel, 0, 1);

    setProgress(nextProgress);
    setActive(Math.round(nextProgress * lastIndex));
  }, [lastIndex]);

  useEffect(() => {
    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);

    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [updateFromScroll]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const handleHorizontalWheel = (event) => {
      const bounds = section.getBoundingClientRect();
      const isPinned = bounds.top <= 0 && bounds.bottom >= window.innerHeight;
      const isHorizontalGesture = Math.abs(event.deltaX) > Math.abs(event.deltaY);

      if (!isPinned || !isHorizontalGesture) return;
      event.preventDefault();
      window.scrollBy({ top: event.deltaX, behavior: "auto" });
    };

    section.addEventListener("wheel", handleHorizontalWheel, { passive: false });
    return () => section.removeEventListener("wheel", handleHorizontalWheel);
  }, []);

  const goToCard = useCallback((index, behavior = "smooth") => {
    const section = sectionRef.current;
    if (!section || !lastIndex) return;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    const targetIndex = clamp(index, 0, lastIndex);

    window.scrollTo({
      top: sectionTop + (targetIndex / lastIndex) * travel,
      behavior,
    });
  }, [lastIndex]);

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    touchRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      scrollY: window.scrollY,
    };
  };

  const handleTouchMove = (event) => {
    const start = touchRef.current;
    const touch = event.touches[0];
    if (!start || !touch) return;

    const deltaX = start.x - touch.clientX;
    const deltaY = start.y - touch.clientY;
    if (Math.abs(deltaX) <= Math.abs(deltaY)) return;

    event.preventDefault();
    window.scrollTo({ top: start.scrollY + deltaX, behavior: "auto" });
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToCard(active + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToCard(active - 1);
    }
  };

  if (!cards.length) return null;

  return (
    <section
      ref={sectionRef}
      id="xp-section-5"
      className="relative bg-[#050505]"
      style={{ height: `${Math.max(cards.length, 1) * 100}vh` }}
    >
      <div
        className="sticky top-0 h-screen overflow-hidden bg-[#050505]"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={() => { touchRef.current = null; }}
        aria-label={`${title}. Horizontal card sequence`}
      >
        <div className="absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-[#050505] via-[#050505]/95 to-transparent">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] sm:gap-4 sm:text-[13px]">
              <span className="h-4 w-px bg-white/20" />
              <span className="hidden text-slate-300 sm:inline">{title}</span>
              <span className="text-slate-300 sm:hidden">The Pattern</span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9A44A] sm:text-[13px]">
                {active + 1} of {cards.length}
              </span>
              <div className="hidden items-center gap-2 sm:flex">
                {cards.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Go to card ${index + 1}`}
                    aria-current={index === active ? "step" : undefined}
                    onClick={() => goToCard(index)}
                    className={`h-3 w-3 rounded-full border transition ${
                      index === active
                        ? "border-[#D9A44A] bg-[#D9A44A]"
                        : "border-white/25 bg-transparent hover:border-[#D9A44A]/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute left-0 top-0 z-10 h-full w-40"
          style={{ background: "linear-gradient(to right, rgba(233,190,120,0.10), transparent)" }}
        />
        <div
          className="pointer-events-none absolute right-0 top-0 z-10 h-full w-40"
          style={{ background: "linear-gradient(to left, rgba(233,190,120,0.10), transparent)" }}
        />

        <div
          className="flex h-full will-change-transform"
          style={{
            width: `${cards.length * 100}vw`,
            transform: `translate3d(-${progress * lastIndex * 100}vw, 0, 0)`,
          }}
        >
          {cards.map((card, index) => (
            <article
              key={index}
              className="flex h-screen w-screen shrink-0 flex-col items-center justify-center px-4 pb-16 pt-24 sm:px-6"
              aria-hidden={index !== active}
            >
              <div
                className="w-full max-w-5xl rounded-[28px] px-6 py-14 text-center sm:rounded-[36px] sm:px-16 sm:py-20"
                style={{
                  background: card.type === "intro"
                    ? "linear-gradient(180deg, #080706 0%, #050505 100%)"
                    : "linear-gradient(180deg, #FBF8EF 0%, #F6F1E2 100%)",
                  boxShadow: card.type === "intro"
                    ? "0 0 60px rgba(217,164,74,0.10)"
                    : "0 30px 80px rgba(0,0,0,0.55), 0 0 40px rgba(217,164,74,0.08)",
                }}
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#C9962E]/40">
                  <Sparkle className="h-7 w-7 text-[#C9962E]" strokeWidth={1.4} />
                </div>

                {card.type === "intro" ? (
                  <div className="mx-auto mt-8 max-w-3xl">
                    <h2 className="font-serif text-[40px] font-medium leading-[1.08] text-[#F5F1E8] sm:text-[58px] md:text-[68px]">
                      Walk Into
                      <span className="block text-[#BE8A2E]">The Pattern</span>
                    </h2>
                    <p className="mt-7 text-[20px] font-medium text-[#F5F1E8] sm:text-[24px]">
                      Let&rsquo;s connect the dots.
                    </p>
                    <p className="mt-5 text-[15px] leading-[1.8] text-slate-400 sm:text-[17px]">
                      The observations you&rsquo;ve seen so far are not isolated.
                      <br />
                      Together, they begin to tell a coherent story.
                    </p>
                  </div>
                ) : (
                  <p className="mx-auto mt-8 max-w-3xl font-serif text-[30px] font-medium leading-[1.28] text-[#BE8A2E] sm:text-[44px] md:text-[52px]">
                    {card.statement}
                  </p>
                )}

                <div className="relative mx-auto mt-10 h-px w-48 bg-gradient-to-r from-transparent via-[#C9962E]/60 to-transparent sm:w-64">
                  <div
                    className="absolute -top-[3px] left-1/2 h-[7px] w-24 -translate-x-1/2"
                    style={{ background: "radial-gradient(ellipse at center, rgba(201,150,46,0.5), transparent 70%)" }}
                  />
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 text-[#D9A44A]">
                <Mouse className="h-5 w-5" strokeWidth={1.6} />
                <span className="text-[12px] font-semibold uppercase tracking-[0.3em]">
                  {index < lastIndex ? "Scroll horizontally" : "Continue scrolling"}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center gap-3">
          <button
            type="button"
            aria-label="Previous card"
            disabled={active === 0}
            onClick={() => goToCard(active - 1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A44A]/50 text-[#D9A44A] transition hover:bg-[#D9A44A]/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next card"
            disabled={active === lastIndex}
            onClick={() => goToCard(active + 1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A44A]/50 text-[#D9A44A] transition hover:bg-[#D9A44A]/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}