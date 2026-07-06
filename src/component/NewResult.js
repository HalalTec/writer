import { useState } from "react";
import {
  Lightbulb,
  ChevronDown,
  TriangleAlert,
  Gem,
  ArrowUpRight,
  ArrowRight,
  Calendar,
  User,
  Fingerprint,
  Sparkle,
  Send,
} from "lucide-react";
import ScoreSnapshot from "./ScoreSnapshot";
import ReferralModal from "./ReferralModal";
import ShareDiagnosticModal from "./ShareDiagnosticModal";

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
const normalizeEmail = (email) => String(email || "").trim().toLowerCase();
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email));
export default function NewResult({ interpretation, scores, contactEmail = "" }) {
  const [showExpanded, setShowExpanded] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [referrerLoading, setReferrerLoading] = useState(false);
  const [referrerError, setReferrerError] = useState("");
  const [referralModalOpen, setReferralModalOpen] = useState(false);
  const [referralUrl, setReferralUrl] = useState("");
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const {
    your_pattern: pattern,
    what_this_pattern_suggests: suggestion,
    what_may_be_quietly_costing_you: quietCost,
    where_hidden_value_may_be_sitting: hiddenValue,
    what_this_may_open_up: possibilities,
  } = interpretation;
  const requestReferrerLink = async (email) => {
    const normalizedEmail = normalizeEmail(email);

    if (!isValidEmail(normalizedEmail)) {
      setReferrerError("Enter a valid email to continue.");
      return false;
    }

    setReferrerLoading(true);
    setReferrerError("");

    try {
      const response = await fetch("/api/referrer-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail }),
      });
      const data = await response.json();

      if (!response.ok || !data?.url) {
        throw new Error(data?.error || "Could not prepare your link.");
      }

      setReferralUrl(data.url);
      setReferralModalOpen(true);

      return true;
    } catch (error) {
      setReferrerError(error.message || "Could not prepare your link.");
      return false;
    } finally {
      setReferrerLoading(false);
    }
  };

  const handleAuditRequest = async () => {
    const emailFromUrl = normalizeEmail(contactEmail);

    if (!isValidEmail(emailFromUrl)) {
      setEmailInput(emailFromUrl);
      setReferrerError("");
      setEmailModalOpen(true);
      return;
    }

    await requestReferrerLink(emailFromUrl);
  };


  const handleSendReferral = () => {
    if (!referralUrl) return;
    setReferralModalOpen(false);
    setShareModalOpen(true);
  };
  const handleEmailSubmit = async (event) => {
    event.preventDefault();
    const created = await requestReferrerLink(emailInput);

    if (created) {
      setEmailModalOpen(false);
    }
  };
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

      {/* What this diagnostic cannot yet show */}
      <div className="rounded-xl border border-white/10 bg-[#10161F] px-6 py-8 md:px-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-8">
          <div className="shrink-0">
            <div
              className="flex h-28 w-28 items-center justify-center rounded-full border border-[#D9A44A]/25 bg-[#0C121B]"
              style={{ filter: "drop-shadow(0 0 16px rgba(217,164,74,0.25))" }}
            >
              <Fingerprint className="h-14 w-14 text-[#D9A44A]" strokeWidth={1.2} />
            </div>
          </div>

          <div className="hidden self-stretch w-px bg-white/10 md:block" />

          <div className="min-w-0 flex-1 text-center md:text-left">
            <h3 className="mb-4 text-[14px] font-bold uppercase tracking-[0.12em] text-[#D9A44A] sm:text-[15px]">
              What This Diagnostic Cannot Yet Show
            </h3>
            <div className="space-y-3 text-[15px] leading-[1.65] text-slate-300 sm:text-[16px]">
              <p>This diagnostic can reveal patterns.</p>
              <p>
                It cannot fully extract the actual strengths, trust signals,
                leverage zones, and career evidence underneath those patterns.
              </p>
              <p>That is what the Professional Leverage Audit™ is designed to uncover.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="rounded-xl border border-white/10 bg-[#10161F] p-6 md:p-8">
        <div className="flex flex-col items-center gap-8 md:flex-row">
          <div className="shrink-0">
            <div
              className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[#D9A44A]/30"
              style={{ filter: "drop-shadow(0 0 20px rgba(217,164,74,0.3))" }}
            >
              <div className="absolute inset-2 rounded-full border border-dashed border-[#D9A44A]/30" />
              <div className="absolute inset-5 rounded-full border border-[#D9A44A]/20" />
              <Sparkle className="h-12 w-12 fill-[#D9A44A] text-[#D9A44A]" />
            </div>
          </div>

          <div className="min-w-0 flex-1 text-center md:text-left">
            <h2 className="font-serif text-[26px] font-medium leading-tight text-[#F5F1E8] sm:text-[30px] md:text-[34px]">
              Ready to turn these patterns into your next advantage?
            </h2>

            <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-slate-300 sm:text-[15px]">
              The Professional Leverage Audit™ goes beyond the diagnostic to
              uncover your unique leverage map, evidence bank, and strategic
              direction dossier.
            </p>

            <button
              type="button"
              onClick={handleAuditRequest}
              disabled={referrerLoading}
              className="group mt-6 flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-b from-[#E8B563] to-[#D9A44A] px-4 py-4 text-center text-[13px] font-bold uppercase tracking-[0.08em] text-[#161005] transition hover:from-[#EFC078] hover:to-[#E0AC53] disabled:cursor-wait disabled:opacity-75 sm:px-6 sm:text-[15px]"
            >
              <span className="min-w-0 whitespace-normal break-words [overflow-wrap:anywhere]">
                {referrerLoading ? "Preparing your link..." : "Request Your Professional Leverage Audit™"}
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </button>


            <button
              type="button"
              onClick={handleAuditRequest}
              disabled={referrerLoading}
              className="mt-3 flex w-full items-center justify-center gap-3 rounded-lg border border-[#D9A44A]/50 px-4 py-4 text-center text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9A44A] transition hover:border-[#D9A44A] hover:bg-[#D9A44A]/10 disabled:cursor-wait disabled:opacity-75 sm:px-6 sm:text-[15px]"
            >
              <Send className="h-5 w-5 shrink-0" />
              <span className="min-w-0 whitespace-normal break-words [overflow-wrap:anywhere]">
                {referrerLoading ? "Preparing referral link..." : "Refer Someone"}
              </span>
            </button>
            {referrerError && !emailModalOpen && (
              <p className="mt-3 text-center text-sm text-red-300 md:text-left">{referrerError}</p>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-[13px] text-slate-400 sm:text-[14px] md:justify-start">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#D9A44A]" />
                <span>2 deep-dive sessions</span>
              </div>

              <div className="hidden h-4 w-px bg-slate-600 md:block" />

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-[#D9A44A]" />
                <span>Personally led by Prof. Leverage</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {emailModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <form
            onSubmit={handleEmailSubmit}
            className="w-full max-w-md rounded-xl border border-white/10 bg-[#10161F] p-6 shadow-2xl"
          >
            <h3 className="font-serif text-2xl text-[#F5F1E8]">Enter your email</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Use the same email you used for your diagnostic.
            </p>

            <label className="mt-5 block text-left text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A44A]">
              Email
            </label>
            <input
              type="email"
              value={emailInput}
              onChange={(event) => setEmailInput(event.target.value)}
              className="mt-2 w-full rounded-lg border border-white/10 bg-[#0B1320] px-4 py-3 text-white outline-none transition focus:border-[#D9A44A]"
              autoComplete="email"
              required
            />

            {referrerError && <p className="mt-3 text-sm text-red-300">{referrerError}</p>}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setEmailModalOpen(false)}
                className="rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={referrerLoading}
                className="rounded-lg bg-gradient-to-b from-[#E8B563] to-[#D9A44A] px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-[#161005] transition disabled:cursor-wait disabled:opacity-75"
              >
                {referrerLoading ? "Preparing..." : "Continue"}
              </button>
            </div>
          </form>
        </div>
      )}


      {shareModalOpen && (
        <ShareDiagnosticModal
          shareUrl={referralUrl}
          resultTitle={pattern.title}
          resultHeading={pattern.value}
          onClose={() => setShareModalOpen(false)}
        />
      )}
      {referralModalOpen && (
        <ReferralModal
          referralUrl={referralUrl}
          onSend={handleSendReferral}
          onClose={() => setReferralModalOpen(false)}
        />
      )}
    </section>
  );
}
