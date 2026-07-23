import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  Check,
  Lock,
  LockKeyhole,
  MessageSquareMore,
  ShieldCheck,
  User,
} from "lucide-react";
import ShareModal from "./ShareModal";
import { markSharePrompted, wasSharePrompted } from "../utils/referral";

export default function NextStepSection() {
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    if (wasSharePrompted()) return;
    const timer = setTimeout(() => {
      markSharePrompted();
      setShareOpen(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Choose your next step */}
      <div className="rounded-xl border border-white/10 bg-[#10161F] px-4 py-8 sm:px-6 md:px-8 md:py-10">
        <div className="mb-8 flex items-center justify-center gap-4">
          <div className="h-px w-10 bg-[#D9A44A]/70 sm:w-14" />
          <h2 className="whitespace-nowrap font-serif text-[26px] font-medium text-[#F5F1E8] sm:text-[32px]">
            Choose Your Next Step
          </h2>
          <div className="h-px w-10 bg-[#D9A44A]/70 sm:w-14" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Debrief option */}
          <div className="flex flex-col rounded-xl border border-[#7ED9A6]/30 bg-[#0C1510] p-6 md:p-7">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#7ED9A6]/50">
                <MessageSquareMore className="h-7 w-7 text-[#7ED9A6]" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7ED9A6] sm:text-[12px]">
                  Best for Quick Clarity
                </p>
                <h3 className="mt-1 font-serif text-[24px] font-medium leading-[1.15] text-[#F5F1E8] sm:text-[28px]">
                  Professional
                  <br />
                  Leverage Debrief™
                </h3>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7ED9A6] sm:text-[12px]">
                  30-Minute Guided Interpretation
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-1 text-[14px] leading-[1.65] text-slate-300 sm:text-[15px]">
              <p>For when the results hit hard and you need clarity.</p>
              <p>
                We help you make sense of the pattern, identify what matters most,
                and separate signal from noise.
              </p>
            </div>

            <div className="my-5 h-px bg-white/10" />

            <ul className="space-y-3 text-[14px] text-slate-200 sm:text-[15px]">
              {[
                "Clarify your main bottleneck",
                "Understand what may be costing you most",
                "Decide what deserves deeper work",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-[2px] h-4 w-4 shrink-0 text-[#7ED9A6]" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#7ED9A6]/60 bg-transparent px-4 py-4 text-[13px] font-bold uppercase tracking-[0.08em] text-[#7ED9A6] transition hover:bg-[#7ED9A6]/10 sm:text-[14px]"
              >
                <Calendar className="h-4 w-4 shrink-0" />
                <span>Book Your Debrief</span>
              </button>
              <p className="mt-3 text-center text-[12px] text-slate-400 sm:text-[13px]">
                30 minutes  •  Focused  •  Practical clarity
              </p>
            </div>
          </div>

          {/* Audit option */}
          <div className="flex flex-col rounded-xl border border-[#D9A44A]/40 bg-[#171208] p-6 md:p-7">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#D9A44A]/60">
                <Briefcase className="h-7 w-7 text-[#D9A44A]" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D9A44A] sm:text-[12px]">
                  Best for Deep Transformation
                </p>
                <h3 className="mt-1 font-serif text-[24px] font-medium leading-[1.15] text-[#F5F1E8] sm:text-[28px]">
                  Professional
                  <br />
                  Leverage Audit™
                </h3>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9A44A] sm:text-[12px]">
                  Deep-Dive Extraction & Mapping
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-1 text-[14px] leading-[1.65] text-slate-300 sm:text-[15px]">
              <p>For when you want the deeper layer.</p>
              <p>
                We uncover the strengths, proof, trust patterns, leverage zones,
                and strategic signals hidden across your career history.
              </p>
            </div>

            <div className="my-5 h-px bg-white/10" />

            <ul className="space-y-3 text-[14px] text-slate-200 sm:text-[15px]">
              {[
                "Signature strength extraction",
                "Evidence bank & leverage map",
                "Positioning narrative & next-move dossier",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-[2px] h-4 w-4 shrink-0 text-[#D9A44A]" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              <button
                type="button"
                className="group flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-b from-[#E8B563] to-[#D9A44A] px-4 py-4 text-[13px] font-bold uppercase tracking-[0.08em] text-[#161005] transition hover:from-[#EFC078] hover:to-[#E0AC53] sm:text-[14px]"
              >
                <span>Request Your Audit</span>
                <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="mt-3 text-center text-[12px] text-slate-400 sm:text-[13px]">
                2 deep-dive sessions  •  Comprehensive  •  Transformational
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="rounded-xl border border-white/10 bg-[#10161F] px-6 py-6 md:px-8">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/10">
          {[
            {
              Icon: ShieldCheck,
              title: "100% Confidential",
              text: "Your results are private and never shared.",
            },
            {
              Icon: LockKeyhole,
              title: "Professional Standards",
              text: "Methodology built on real career data and expert frameworks.",
            },
            {
              Icon: User,
              title: "Expert Led",
              text: "Personally led by Prof. Leverage.",
            },
            {
              Icon: Award,
              title: "Proven Impact",
              text: "Helping ambitious professionals unlock their next level.",
            },
          ].map(({ Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3 md:px-5 md:first:pl-0 md:last:pr-0">
              <Icon className="mt-[2px] h-6 w-6 shrink-0 text-[#D9A44A]" strokeWidth={1.5} />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D9A44A] sm:text-[12px]">
                  {title}
                </p>
                <p className="mt-1 text-[12px] leading-[1.5] text-slate-400 sm:text-[13px]">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Page footer */}
      <div className="flex flex-col items-center justify-between gap-4 px-1 pb-2 pt-2 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center border border-[#D9A44A] font-serif text-lg text-[#D9A44A]">
            PL
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-[15px] font-semibold tracking-[0.18em] text-[#D9A44A]">
              <span className="text-[#EDE6D6]">PROF</span>LEVERAGE
            </span>
            <span className="mt-[2px] text-[6px] tracking-[0.28em] text-gray-400">
              CLARITY. LEVERAGE. NEXT LEVEL.
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className="text-[13px] font-medium text-[#D9A44A] underline underline-offset-4 transition hover:opacity-80"
          >
            Share the diagnostic
          </button>
          <div className="h-4 w-px bg-white/15" />
          <div className="flex items-center gap-2 text-[13px] text-slate-400">
            <Lock className="h-4 w-4 text-[#D9A44A]" />
            <span>All rights reserved. ProfLeverage.</span>
          </div>
        </div>
      </div>

      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
    </>
  );
}
