import { useState } from "react";
import {
  User,
  Target,
  HandHeart,
  TrendingUp,
  BookOpen,
  Compass,
  Gem,
  Rocket,
  Info,
} from "lucide-react";

const SCORE_DEFINITIONS = [
  { key: "identity_clarity", icon: User, label: "Identity Clarity" },
  { key: "value_articulation", icon: BookOpen, label: "Value Articulation" },
  { key: "evidence_visibility", icon: Gem, label: "Evidence Visibility" },
  {
    key: "signature_strength_recognition",
    icon: TrendingUp,
    label: "Signature Strength Recognition",
  },
  {
    key: "trust_pattern_awareness",
    icon: HandHeart,
    label: "Trust Pattern Awareness",
  },
  { key: "positioning_strength", icon: Target, label: "Positioning Strength" },
  { key: "next_move_clarity", icon: Compass, label: "Next-Move Clarity" },
  {
    key: "leverage_utilization",
    icon: Rocket,
    label: "Leverage Utilization",
  },
];

function ScoreBar({ Icon, label, score }) {
  const numericScore = Number(score);
  const percentage = Math.min(Math.max((numericScore / 10) * 100, 0), 100);

  return (
    <div className="flex items-start gap-4">
      <Icon className="mt-[2px] h-5 w-5 shrink-0 text-slate-300" strokeWidth={1.6} />

      <div className="min-w-0 flex-1">
        <div className="mb-2 flex items-start justify-between gap-3">
          <span className="text-[14px] text-slate-100 sm:text-[15px]">{label}</span>
          <span className="shrink-0 text-[20px] font-light text-white">
            {numericScore.toFixed(1)}
          </span>
        </div>

        <div className="h-[7px] overflow-hidden rounded-full bg-[#2A303A]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#C9923B] to-[#E8B563] transition-[width] duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function ScoreSnapshot({ scores }) {
  const [showHelp, setShowHelp] = useState(false);

  const scoreItems = SCORE_DEFINITIONS.map((definition) => ({
    ...definition,
    score: scores[definition.key],
  }));
  const leftColumn = scoreItems.slice(0, 4);
  const rightColumn = scoreItems.slice(4);

  const renderColumn = (items) => (
    <div className="space-y-7">
      {items.map((item) => (
        <ScoreBar
          key={item.key}
          Icon={item.icon}
          label={item.label}
          score={item.score}
        />
      ))}
    </div>
  );

  return (
    <div className="rounded-xl border border-white/10 bg-[#10161F] p-6 md:px-8">
      <div className="mb-7 flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#D9A44A] sm:text-[15px]">
          Your Score Snapshot
        </h2>

        <button
          type="button"
          onClick={() => setShowHelp((current) => !current)}
          aria-expanded={showHelp}
          aria-controls="score-snapshot-help"
          className="flex items-center gap-2 text-[13px] text-slate-300 transition hover:text-white"
        >
          <span className="underline underline-offset-4">
            {showHelp ? "Hide score guide" : "How scores work"}
          </span>
          <Info className="h-4 w-4" />
        </button>
      </div>

      {showHelp && (
        <p
          id="score-snapshot-help"
          className="mb-6 rounded-lg border border-white/10 bg-[#0C121B] p-4 text-sm leading-relaxed text-slate-400"
        >
          Each score is the answer you selected for that diagnostic category.
          Scores range from 1 (low) to 10 (high).
        </p>
      )}

      <div className="grid gap-x-14 gap-y-7 md:grid-cols-2">
        {renderColumn(leftColumn)}
        {renderColumn(rightColumn)}
      </div>

      <div className="mt-8 text-center text-[13px] text-slate-500">
        Scores range from 1 (low) to 10 (high)
      </div>
    </div>
  );
}
