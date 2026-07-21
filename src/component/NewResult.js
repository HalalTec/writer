import { useEffect, useState } from "react";
import {
  Award,
  Briefcase,
  CalendarDays,
  ChartColumnIncreasing,
  Check,
  ChevronDown,
  Clock3,
  Fingerprint,
  Gem,
  Lightbulb,
  Lock,
  LockKeyhole,
  Map,
  MessageSquareMore,
  ShieldCheck,
  Sparkle,
  Sparkles,
  Target,
  TriangleAlert,
  ArrowUpRight,
  ArrowRight,
  User,
  UserRound,
  Users,
} from "lucide-react";
import ScoreSnapshot from "./ScoreSnapshot";
import ShareModal from "./ShareModal";
import ReferralModal from "./ReferralModal";
import ReferralFloatingPill from "./ReferralFloatingPill";
import { markReferralShared, markSharePrompted, rememberReferralLink, wasReferralShared, wasSharePrompted } from "../utils/referral";

const GOLD = "#D9A44A";
const GREEN = "#7ED9A6";
const INITIAL_SHARE_PROMPT_DELAY_MS = 12000;

const BulletList = ({ items }) => (
  <ul className="space-y-3 text-left text-[14px] leading-[1.6] text-slate-300 sm:text-[15px]">
    {items.map((item, index) => (
      <li key={index} className="flex items-start gap-3 text-left">
        <span className="shrink-0 text-slate-400" aria-hidden="true">-</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const IconBadge = ({ Icon, color, size = 44, iconSize = 20 }) => (
  <div className="flex shrink-0 items-center justify-center rounded-full border" style={{ width: size, height: size, borderColor: `${color}66` }}>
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
  const [referralUrl, setReferralUrl] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const [referralPromptOpen, setReferralPromptOpen] = useState(false);
  const [openShareAfterEmail, setOpenShareAfterEmail] = useState(false);
  const [shareDismissed, setShareDismissed] = useState(false);
  const [showSharePill, setShowSharePill] = useState(() => wasSharePrompted());
  const [hasSharedReferral, setHasSharedReferral] = useState(() => wasReferralShared());

  useEffect(() => {
    if (wasSharePrompted()) return undefined;

    const timer = setTimeout(() => {
      markSharePrompted();
      setReferralPromptOpen(true);
    }, INITIAL_SHARE_PROMPT_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!shareDismissed || referralPromptOpen || shareOpen || showSharePill) return undefined;

    const timer = setTimeout(() => setShowSharePill(true), 12000);
    return () => clearTimeout(timer);
  }, [shareDismissed, referralPromptOpen, shareOpen, showSharePill]);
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
      rememberReferralLink(data.url, normalizedEmail);
      return true;
    } catch (error) {
      setReferrerError(error.message || "Could not prepare your link.");
      return false;
    } finally {
      setReferrerLoading(false);
    }
  };

  const prepareReferralForSharing = async () => {
    if (referralUrl) return true;

    const emailFromUrl = normalizeEmail(contactEmail);

    if (!isValidEmail(emailFromUrl)) {
      setEmailInput(emailFromUrl);
      setOpenShareAfterEmail(true);
      setReferrerError("");
      setEmailModalOpen(true);
      setReferralPromptOpen(false);
      return false;
    }

    return requestReferrerLink(emailFromUrl);
  };

  const openShareFlow = async () => {
    setReferralPromptOpen(true);
    setShareDismissed(false);

    if (!referralUrl && isValidEmail(contactEmail)) {
      await requestReferrerLink(contactEmail);
    }
  };

  const handleEmailSubmit = async (event) => {
    event.preventDefault();
    const created = await requestReferrerLink(emailInput);

    if (created) {
      setEmailModalOpen(false);
      setReferralPromptOpen(false);
      if (openShareAfterEmail) {
        setOpenShareAfterEmail(false);
        setShareOpen(true);
      }
    }
  };

  const handleReferralPromptClose = () => {
    setReferralPromptOpen(false);
    setShareDismissed(true);
  };

  const handleReferralPromptSend = async () => {
    const ok = await prepareReferralForSharing();
    if (!ok) return;

    setReferralPromptOpen(false);
    setShareOpen(true);
  };
  const handleShareClose = () => {
    setShareOpen(false);
    setShareDismissed(true);
  };

  const handleReferralActionComplete = () => {
    markReferralShared();
    setHasSharedReferral(true);
  };

  const handlePillInvite = () => {
    setShareDismissed(false);
    setReferralPromptOpen(true);
  };

  const handlePillProgress = () => {
    setShareDismissed(false);
    setReferralPromptOpen(true);
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 md:py-10">
      <div className="rounded-2xl border border-white/10 bg-[#10161F] px-6 py-12 text-center md:px-8">
        <div className="mb-5 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D9A44A]/60" style={{ filter: "drop-shadow(0 0 12px rgba(217,164,74,0.45))" }}>
            <Sparkle className="h-6 w-6 text-[#D9A44A]" strokeWidth={1.4} />
          </div>
        </div>

        <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#D9A44A] md:text-sm">{pattern.title}</p>

        <h1 className="font-serif text-[34px] font-medium leading-tight text-[#F5F1E8] sm:text-5xl md:text-[52px]">{pattern.value}</h1>

        <div className="mt-5 space-y-1 text-[16px] leading-relaxed text-slate-300 md:text-[18px]">
          {pattern.summary.map((line, index) => <p key={index}>{line}</p>)}
        </div>
      </div>

      <ScoreSnapshot scores={scores} />

      <div className="rounded-xl border border-white/10 bg-[#10161F] px-6 py-6 md:px-8">
        <div className="flex items-start gap-4 md:gap-5">
          <IconBadge Icon={Lightbulb} color={GOLD} />

          <div className="min-w-0 flex-1 pt-2">
            <h3 className="mb-4 text-[13px] font-bold uppercase tracking-[0.2em] text-[#D9A44A] sm:text-sm">{suggestion.title}</h3>

            <div className="space-y-3 text-[14px] leading-[1.7] text-slate-300 sm:text-[15px]">
              {suggestion.short.map((item, index) => <p key={index}>{item}</p>)}
            </div>

            {showExpanded && (
              <div className="mt-5 border-t border-white/10 pt-5">
                <BulletList items={suggestion.expanded} />
              </div>
            )}

            <button type="button" onClick={() => setShowExpanded((current) => !current)} aria-expanded={showExpanded} className="mt-6 flex w-full items-center justify-between border-t border-white/10 pt-5 text-[16px] font-medium text-[#D9A44A] transition hover:opacity-80">
              <span>{showExpanded ? "Show less" : "Read deeper"}</span>
              <ChevronDown className={`h-5 w-5 transition-transform ${showExpanded ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { data: quietCost, Icon: TriangleAlert, color: GOLD },
          { data: hiddenValue, Icon: Gem, color: GREEN },
          { data: possibilities, Icon: ArrowUpRight, color: GREEN },
        ].map(({ data, Icon, color }) => (
          <div key={data.title} className="rounded-xl border border-white/10 bg-[#10161F] p-6 text-left">
            <div className="mb-5 flex items-center gap-4">
              <IconBadge Icon={Icon} color={color} />
              <h3 className="text-[13px] font-bold uppercase leading-[1.5] tracking-[0.12em]" style={{ color }}>{data.title}</h3>
            </div>
            <BulletList items={data.points} />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#10161F] px-6 py-8 md:px-10 md:py-10">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-12">
          <div className="shrink-0 md:pl-2">
            <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-dotted border-[#D9A44A]/40" style={{ filter: "drop-shadow(0 0 22px rgba(217,164,74,0.25))" }}>
              <div className="absolute inset-3 rounded-full border border-[#D9A44A]/25" />
              <div className="absolute inset-6 rounded-full border border-dashed border-[#D9A44A]/20" />
              <Fingerprint className="h-20 w-20 text-[#D9A44A]" strokeWidth={1.1} />
            </div>
          </div>

          <div className="min-w-0 flex-1 text-center md:text-left">
            <h2 className="font-serif text-[26px] font-medium leading-tight text-[#F5F1E8] sm:text-[30px]">This Is The Surface. Not The Full Story.</h2>
            <div className="mx-auto mt-4 h-[3px] w-12 rounded-full bg-[#D9A44A] md:mx-0" />
            <div className="mt-5 space-y-2 text-[14px] leading-[1.7] text-slate-300 sm:text-[15px]">
              <p>These patterns show where the friction is.</p>
              <p>But they do not yet reveal the deeper proof, repeated trust, hidden strengths, and career moments underneath them.</p>
              <p>That deeper layer often explains your biggest wins, missed opportunities, and strongest next move.</p>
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
            <div key={label[0]} className={`flex flex-col items-center gap-3 px-2 text-center ${index === 4 ? "col-span-2 sm:col-span-1" : ""}`}>
              <div className={circled ? "flex h-11 w-11 items-center justify-center rounded-full border border-[#D9A44A]/50" : "flex h-11 w-11 items-center justify-center"}>
                <Icon className={circled ? "h-5 w-5 text-[#D9A44A]" : "h-7 w-7 text-[#D9A44A]"} strokeWidth={circled ? 1.6 : 1.4} />
              </div>
              <p className="text-[13px] leading-[1.45] text-slate-200 sm:text-[14px]">{label[0]}<br />{label[1]}</p>
            </div>
          ))}
        </div>

        <p className="mt-9 text-center text-[15px] font-medium text-[#D9A44A] sm:text-[16px]">The Professional Leverage Audit uncovers this deeper layer.</p>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#10161F] px-4 py-8 sm:px-6 md:px-8 md:py-10">
        <div className="mb-8 flex items-center justify-center gap-4">
          <div className="h-px w-10 bg-[#D9A44A]/70 sm:w-14" />
          <h2 className="whitespace-nowrap font-serif text-[26px] font-medium text-[#F5F1E8] sm:text-[32px]">Choose Your Next Step</h2>
          <div className="h-px w-10 bg-[#D9A44A]/70 sm:w-14" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative order-2 overflow-hidden rounded-xl border border-slate-700/70 bg-[#0B121C] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.35)] sm:p-7 md:col-span-2 md:p-9">
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-slate-400/5 blur-3xl" />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-[#0D1622] sm:h-[72px] sm:w-[72px]">
                <MessageSquareMore className="h-8 w-8 text-slate-300" strokeWidth={1.6} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-xl font-medium leading-tight text-slate-100 sm:text-2xl">Need help understanding your results first?</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400 sm:text-[15px]">Talk it through with a real person. Get clarity on your results, the signals that matter most, and what they may be pointing to.</p>

                <a href="https://audit.profleverage.com/debrief" className="group mt-5 flex w-full items-center gap-3 rounded-md border border-slate-600 bg-[#0E1722] px-4 py-3 text-left transition-all duration-200 hover:border-slate-400 hover:bg-[#131E2B] focus:outline-none focus:ring-2 focus:ring-slate-400/60">
                  <CalendarDays className="h-[19px] w-[19px] shrink-0 text-slate-300" strokeWidth={1.7} />
                  <span className="min-w-0 flex-1 text-xs font-semibold uppercase tracking-[0.025em] text-slate-100 sm:text-sm">Book a 30-minute Professional Leverage Debrief�</span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-slate-300 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.7} />
                </a>

                <div className="mt-4 grid grid-cols-1 gap-3 text-sm text-slate-400 sm:grid-cols-3 sm:gap-0">
                  <div className="flex items-center gap-2 sm:justify-center"><Clock3 className="h-[17px] w-[17px]" strokeWidth={1.7} /><span>30 minutes</span></div>
                  <div className="flex items-center gap-2 sm:justify-center sm:border-l sm:border-slate-700"><UserRound className="h-[17px] w-[17px]" strokeWidth={1.7} /><span>Live 1-on-1</span></div>
                  <div className="flex items-center gap-2 sm:justify-center sm:border-l sm:border-slate-700"><Sparkles className="h-[17px] w-[17px]" strokeWidth={1.7} /><span>Practical clarity</span></div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 flex flex-col rounded-xl border border-[#D9A44A]/40 bg-[#171208] p-6 md:col-span-2 md:p-7">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#4A3B20] bg-[#2B2416] px-4 py-2 text-[13px] font-semibold uppercase tracking-wide text-[#F4D37A] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:bg-[#362B19]">
              <span className="text-sm text-[#F6C34F]" aria-hidden="true">&#9733;</span>
              <span>Recommended Next Step</span>
            </div>
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#D9A44A]/60">
                <Briefcase className="h-7 w-7 text-[#D9A44A]" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D9A44A] sm:text-[12px]">Best for Going Beyond the Results</p>
                <h3 className="mt-1 font-serif text-[24px] font-medium leading-[1.15] text-[#F5F1E8] sm:text-[28px]">Professional<br />Leverage Audit</h3>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9A44A] sm:text-[12px]">Deep Career Extraction & Strategic Mapping</p>
              </div>
            </div>

            <div className="mt-5 space-y-1 text-[14px] leading-[1.65] text-slate-300 sm:text-[15px]">
              <p>The diagnostic showed the pattern.</p>
              <p>The Audit uncovers the career story, strengths, proof, and trust behind it—revealing what your results alone cannot explain.</p>
            </div>

            <div className="my-5 h-px bg-white/10" />
            <ul className="space-y-3 text-[14px] text-slate-200 sm:text-[15px]">
              {["Uncover strengths hidden across your career history", "Extract proof, trust signals, and leverage you may be overlooking", "Build a clearer picture of where your greatest opportunity really lies"].map((item) => (
                <li key={item} className="flex items-start gap-3"><Check className="mt-[2px] h-4 w-4 shrink-0 text-[#D9A44A]" strokeWidth={2.5} /><span>{item}</span></li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <a href="https://audit.profleverage.com" className="group flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-b from-[#E8B563] to-[#D9A44A] px-4 py-4 text-[13px] font-bold uppercase tracking-[0.08em] text-[#161005] transition hover:from-[#EFC078] hover:to-[#E0AC53] sm:text-[14px]">
                <span>See how it works</span>
                <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>
              <p className="mt-3 text-center text-[12px] text-slate-400 sm:text-[13px]">Personalized • Self-Paced • Private by Design</p>
            </div>
          </div>
        </div>

        {/* <button type="button" onClick={openShareFlow} disabled={referrerLoading} className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg border border-[#D9A44A]/50 px-4 py-4 text-center text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9A44A] transition hover:border-[#D9A44A] hover:bg-[#D9A44A]/10 disabled:cursor-wait disabled:opacity-75 sm:px-6 sm:text-[15px]">
          <Send className="h-5 w-5 shrink-0" />
          <span>{referrerLoading ? "Preparing referral link..." : "Refer Someone"}</span>
        </button>
        {referrerError && !emailModalOpen && <p className="mt-3 text-center text-sm text-red-300">{referrerError}</p>} */}
      </div>

      {emailModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4">
          <form onSubmit={handleEmailSubmit} className="w-full max-w-md rounded-xl border border-white/10 bg-[#10161F] p-6 shadow-2xl">
            <h3 className="font-serif text-2xl text-[#F5F1E8]">Enter your email</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Use the same email you used for your diagnostic.</p>

            <label className="mt-5 block text-left text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A44A]">Email</label>
            <input type="email" value={emailInput} onChange={(event) => setEmailInput(event.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#0B1320] px-4 py-3 text-white outline-none transition focus:border-[#D9A44A]" autoComplete="email" required />

            {referrerError && <p className="mt-3 text-sm text-red-300">{referrerError}</p>}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setEmailModalOpen(false)} className="rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5">Cancel</button>
              <button type="submit" disabled={referrerLoading} className="rounded-lg bg-gradient-to-b from-[#E8B563] to-[#D9A44A] px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-[#161005] transition disabled:cursor-wait disabled:opacity-75">{referrerLoading ? "Preparing..." : "Continue"}</button>
            </div>
          </form>
        </div>
      )}

      <div className="rounded-xl border border-white/10 bg-[#10161F] px-6 py-6 md:px-8">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/10">
          {[
            { Icon: ShieldCheck, title: "100% Confidential", text: "Your results are private and never shared." },
            { Icon: LockKeyhole, title: "Professional Standards", text: "Methodology built on real career data and expert frameworks." },
            { Icon: User, title: "Expert Led", text: "Personally led by Ibrahim Kaizen & his team" },
            { Icon: Award, title: "Proven Impact", text: "Helping ambitious professionals unlock their next level." },
          ].map(({ Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3 md:px-5 md:first:pl-0 md:last:pr-0">
              <Icon className="mt-[2px] h-6 w-6 shrink-0 text-[#D9A44A]" strokeWidth={1.5} />
              <div className="min-w-0"><p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D9A44A] sm:text-[12px]">{title}</p><p className="mt-1 text-[12px] leading-[1.5] text-slate-400 sm:text-[13px]">{text}</p></div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 px-1 pb-2 pt-2 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center border border-[#D9A44A] font-serif text-lg text-[#D9A44A]">PL</div>
          <div className="flex flex-col"><span className="font-serif text-[15px] font-semibold tracking-[0.18em] text-[#D9A44A]"><span className="text-[#EDE6D6]">PROF</span>LEVERAGE</span><span className="mt-[2px] text-[6px] tracking-[0.28em] text-gray-400">CLARITY. LEVERAGE. NEXT LEVEL.</span></div>
        </div>

        <div className="flex items-center gap-4">
          {/* <button type="button" onClick={openShareFlow} className="text-[13px] font-medium text-[#D9A44A] underline underline-offset-4 transition hover:opacity-80">Share the diagnostic</button> */}
          <div className="h-4 w-px bg-white/15" />
          <div className="flex items-center gap-2 text-[13px] text-slate-400"><Lock className="h-4 w-4 text-[#D9A44A]" /><span>All rights reserved. ProfLeverage.</span></div>
        </div>
      </div>

      {referralPromptOpen && (
        <ReferralModal
          onClose={handleReferralPromptClose}
          referralUrl={referralUrl}
          onSend={handleReferralPromptSend}
          preparing={referrerLoading}
        />
      )}
      <ShareModal
        open={shareOpen}
        onClose={handleShareClose}
        referralUrl={referralUrl}
        onPrepareReferral={prepareReferralForSharing}
        preparing={referrerLoading}
        error={referrerError}
        resultHeading={pattern.value}
        onReferralActionComplete={handleReferralActionComplete}
        initialStep="share"
      />
      {showSharePill && !referralPromptOpen && !shareOpen && !emailModalOpen && (
        <ReferralFloatingPill shared={hasSharedReferral} onInvite={handlePillInvite} onProgress={handlePillProgress} />
      )}
    </section>
  );
}
