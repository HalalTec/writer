import { useState } from "react";
import {
  Lightbulb,
  ChevronDown,
  TriangleAlert,
  Gem,
  ArrowUpRight,
  ChartColumnIncreasing,
  Map,
  Target,
  Users,
  Fingerprint,
  Sparkle,
} from "lucide-react";
import ScoreSnapshot from "./ScoreSnapshot";
import NextStepSection from "./NextStepSection";

const GOLD = "#D9A44A";
const GREEN = "#7ED9A6";

const BulletList = ({ items }) => (
  <ul className="space-y-3 text-left text-[14px] leading-[1.6] text-slate-300 sm:text-[15px]">
    {items.map((item, index) => (
      <li key={index} className="flex items-start gap-3 text-left">
        <span className="shrink-0 text-slate-400" aria-hidden="true">•</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const IconBadge = ({ Icon, color, size = 44, iconSize = 20 }) => (
  <div
    className="flex shrink-0 items-center justify-center rounded-full border"
    style={{ width: size, height: size, borderColor: `${color}66` }}
  >
    <Icon style={{ color }} size={iconSize} strokeWidth={1.6} />
  </div>
);

export default function NewResult({ interpretation, scores }) {
  const [showExpanded, setShowExpanded] = useState(false);

  const {
    your_pattern: pattern,
    what_this_pattern_suggests: suggestion,
    what_may_be_quietly_costing_you: quietCost,
    where_hidden_value_may_be_sitting: hiddenValue,
    what_this_may_open_up: possibilities,
  } = interpretation;

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 md:py-10">

      {/* Pattern hero */}
      <div className="rounded-2xl border border-white/10 bg-[#10161F] px-6 py-12 text-center md:px-8">
        <div className="mb-5 flex justify-center">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D9A44A]/60"
            style={{ filter: "drop-shadow(0 0 12px rgba(217,164,74,0.45))" }}
          >
            <Sparkle className="h-6 w-6 text-[#D9A44A]" strokeWidth={1.4} />
          </div>
        </div>

        <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#D9A44A] md:text-sm">
          {pattern.title}
        </p>

        <h1 className="font-serif text-[34px] font-medium leading-tight text-[#F5F1E8] sm:text-5xl md:text-[52px]">
          {pattern.value}
        </h1>

        <div className="mt-5 space-y-1 text-[16px] leading-relaxed text-slate-300 md:text-[18px]">
          {pattern.summary.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>

      <ScoreSnapshot scores={scores} />

      {/* What this pattern suggests */}
      <div className="rounded-xl border border-white/10 bg-[#10161F] px-6 py-6 md:px-8">
        <div className="flex items-start gap-4 md:gap-5">
          <IconBadge Icon={Lightbulb} color={GOLD} />

          <div className="min-w-0 flex-1 pt-2">
            <h3 className="mb-4 text-[13px] font-bold uppercase tracking-[0.2em] text-[#D9A44A] sm:text-sm">
              {suggestion.title}
            </h3>

            <div className="space-y-3 text-[14px] leading-[1.7] text-slate-300 sm:text-[15px]">
              {suggestion.short.map((item, index) => (
                <p key={index}>{item}</p>
              ))}
            </div>

            {showExpanded && (
              <div className="mt-5 border-t border-white/10 pt-5">
                <BulletList items={suggestion.expanded} />
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowExpanded((current) => !current)}
              aria-expanded={showExpanded}
              className="mt-6 flex w-full items-center justify-between border-t border-white/10 pt-5 text-[16px] font-medium text-[#D9A44A] transition hover:opacity-80"
            >
              <span>{showExpanded ? "Show less" : "Read deeper"}</span>
              <ChevronDown
                className={`h-5 w-5 transition-transform ${showExpanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Three insight columns */}
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { data: quietCost, Icon: TriangleAlert, color: GOLD },
          { data: hiddenValue, Icon: Gem, color: GREEN },
          { data: possibilities, Icon: ArrowUpRight, color: GREEN },
        ].map(({ data, Icon, color }) => (
          <div key={data.title} className="rounded-xl border border-white/10 bg-[#10161F] p-6 text-left">
            <div className="mb-5 flex items-center gap-4">
              <IconBadge Icon={Icon} color={color} />
              <h3
                className="text-[13px] font-bold uppercase leading-[1.5] tracking-[0.12em]"
                style={{ color }}
              >
                {data.title}
              </h3>
            </div>
            <BulletList items={data.points} />
          </div>
        ))}
      </div>

      {/* This is the surface, not the full story */}
      <div className="rounded-xl border border-white/10 bg-[#10161F] px-6 py-8 md:px-10 md:py-10">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-12">
          <div className="shrink-0 md:pl-2">
            <div
              className="relative flex h-44 w-44 items-center justify-center rounded-full border border-dotted border-[#D9A44A]/40"
              style={{ filter: "drop-shadow(0 0 22px rgba(217,164,74,0.25))" }}
            >
              <div className="absolute inset-3 rounded-full border border-[#D9A44A]/25" />
              <div className="absolute inset-6 rounded-full border border-dashed border-[#D9A44A]/20" />
              <Fingerprint className="h-20 w-20 text-[#D9A44A]" strokeWidth={1.1} />
            </div>
          </div>

          <div className="min-w-0 flex-1 text-center md:text-left">
            <h2 className="font-serif text-[26px] font-medium leading-tight text-[#F5F1E8] sm:text-[30px]">
              This Is The Surface. Not The Full Story.
            </h2>
            <div className="mx-auto mt-4 h-[3px] w-12 rounded-full bg-[#D9A44A] md:mx-0" />

            <div className="mt-5 space-y-2 text-[14px] leading-[1.7] text-slate-300 sm:text-[15px]">
              <p>These patterns show where the friction is.</p>
              <p>
                But they do not yet reveal the deeper proof, repeated trust, hidden strengths,
                and career moments underneath them.
              </p>
              <p>
                That deeper layer often explains your biggest wins, missed opportunities,
                and strongest next move.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-y-8 sm:grid-cols-3 md:grid-cols-5 md:divide-x md:divide-white/10">
          {[
            { Icon: Users, label: ["Deeper Strengths", "& Proof"], circled: true },
            { Icon: Target, label: ["Repeatable Trust", "Patterns"], circled: true },
            { Icon: Map, label: ["Leverage", "Zones"], circled: false },
            { Icon: ChartColumnIncreasing, label: ["Strategic Direction", "Dossier"], circled: false },
            { Icon: Sparkle, label: ["Your Unique", "Advantage"], circled: true },
          ].map(({ Icon, label, circled }, index) => (
            <div
              key={label[0]}
              className={`flex flex-col items-center gap-3 px-2 text-center ${index === 4 ? "col-span-2 sm:col-span-1" : ""}`}
            >
              {circled ? (
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A44A]/50">
                  <Icon className="h-5 w-5 text-[#D9A44A]" strokeWidth={1.6} />
                </div>
              ) : (
                <div className="flex h-11 w-11 items-center justify-center">
                  <Icon className="h-7 w-7 text-[#D9A44A]" strokeWidth={1.4} />
                </div>
              )}
              <p className="text-[13px] leading-[1.45] text-slate-200 sm:text-[14px]">
                {label[0]}
                <br />
                {label[1]}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-9 text-center text-[15px] font-medium text-[#D9A44A] sm:text-[16px]">
          The Professional Leverage Audit™ uncovers this deeper layer.
        </p>
      </div>

      <NextStepSection />
    </section>
  );
}
