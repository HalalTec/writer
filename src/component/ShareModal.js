import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  X,
  Send,
  Gift,
  Lock,
  Link2,
  Mail,
  ChevronRight,
  Trophy,
  TrendingUp,
  Users,
  LockKeyhole,
} from "lucide-react";
import {
  buildShareTargets,
  copyReferralLink,
  fetchReferralProgress,
  getReferralCodeFromLink,
  REFERRAL_GOAL,
} from "../utils/referral";

export const WhatsAppIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2.05 22l5.3-1.39a9.87 9.87 0 0 0 4.69 1.19h.01c5.46 0 9.9-4.44 9.9-9.9a9.84 9.84 0 0 0-2.9-7A9.84 9.84 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
  </svg>
);

export const LinkedInIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
  </svg>
);

const shareOptions = [
  { key: "copy", title: "Copy Private Link", subtitle: "Share anywhere", rowClass: "bg-[#EAF1FE] hover:bg-[#DFEAFD]", iconClass: "bg-[#2563EB]", Icon: Link2 },
  { key: "whatsapp", title: "Send via WhatsApp", subtitle: "Share in chats or groups", rowClass: "bg-[#E9F9EF] hover:bg-[#DCF5E6]", iconClass: "bg-[#22C55E]", Icon: WhatsAppIcon },
  { key: "email", title: "Send via Email", subtitle: "Send a personal message", rowClass: "bg-[#F7EDFA] hover:bg-[#F2E2F8]", iconClass: "bg-[#A855F7]", Icon: Mail },
  { key: "linkedin", title: "Send via LinkedIn", subtitle: "Share with your network", rowClass: "bg-[#EAF1FE] hover:bg-[#DFEAFD]", iconClass: "bg-[#0A66C2]", Icon: LinkedInIcon },
];

export default function ShareModal({
  open,
  onClose,
  referralUrl = "",
  onPrepareReferral,
  preparing = false,
  error = "",
  resultHeading = "Professional Leverage Diagnostic",
  onReferralActionComplete,
  initialStep = "prompt",
}) {
  const navigate = useNavigate();
  const [step, setStep] = useState("prompt");
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState({ completed: 0, goal: REFERRAL_GOAL });
  const referralCode = useMemo(() => getReferralCodeFromLink(referralUrl), [referralUrl]);
  const shareTargets = useMemo(() => buildShareTargets(referralUrl), [referralUrl]);
  const completedCount = Math.min(progress.completed, progress.goal);

  useEffect(() => {
    if (!open) return undefined;

    setStep(initialStep);
    setCopied(false);
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open, initialStep]);

  useEffect(() => {
    if (!open || !referralCode) return undefined;

    let cancelled = false;
    fetchReferralProgress(referralCode)
      .then((nextProgress) => {
        if (!cancelled) setProgress(nextProgress);
      })
      .catch((loadError) => {
        if (!cancelled) console.error("Referral progress load error:", loadError);
      });

    return () => {
      cancelled = true;
    };
  }, [open, referralCode]);

  if (!open) return null;

  const prepareAndShare = async () => {
    if (!referralUrl && onPrepareReferral) {
      const ok = await onPrepareReferral();
      if (!ok) return;
    }
    setStep("share");
  };

  const handleShare = async (key) => {
    if (!referralUrl) {
      const ok = onPrepareReferral ? await onPrepareReferral() : false;
      if (!ok) return;
    }

    if (key === "copy") {
      const ok = await copyReferralLink(referralUrl);
      setCopied(ok);
      if (ok) onReferralActionComplete?.();
      setTimeout(() => setCopied(false), 2000);
      return;
    }

    window.open(shareTargets[key](), "_blank", "noopener,noreferrer");
    onReferralActionComplete?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-2 py-2 sm:px-3 sm:py-3" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="relative max-h-[calc(100vh-1rem)] w-full max-w-[370px] overflow-y-auto rounded-xl bg-white px-4 py-4 text-[#14213D] shadow-2xl sm:max-h-[calc(100vh-1.5rem)] sm:max-w-[500px] sm:px-6 sm:py-5" onClick={(event) => event.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-slate-400 transition hover:text-slate-600">
          <X className="h-5 w-5" strokeWidth={2.5} />
        </button>

        {step === "prompt" ? (
          <>
            <div className="flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4F6FA]">
                <Send className="h-8 w-8 text-[#14213D]" strokeWidth={1.5} />
              </div>
            </div>

            <h2 className="mt-3 text-center text-[26px] font-extrabold leading-tight tracking-tight sm:text-[26px]">
              Someone came to mind?
            </h2>

            <p className="mx-auto mt-2 max-w-md text-center text-[14px] leading-[1.6] text-slate-600 sm:text-[15px]">
              Share the diagnostic with a capable professional whose career may not be fully reflecting what they can do.
            </p>

            <div className="mt-3 flex items-center gap-4 rounded-xl bg-[#FBF4DE] px-4 py-4">
              <Gift className="h-11 w-11 shrink-0 text-[#C9962E]" strokeWidth={1.8} />
              <div className="border-l border-[#E5D9AE] pl-4">
                <p className="text-[14px] leading-[1.55] text-[#14213D] sm:text-[15px]">
                  <span className="font-bold">Help {progress.goal} professionals</span> complete the assessment and receive a
                </p>
                <p className="mt-1 text-[21px] font-extrabold leading-tight text-[#C9962E] sm:text-[24px]">FREE 30-minute</p>
                <p className="text-[14px] font-bold text-[#14213D] sm:text-[15px]">Professional Leverage Debrief.</p>
              </div>
            </div>

            {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-center text-sm text-red-700">{error}</p>}

            <button
              type="button"
              onClick={prepareAndShare}
              disabled={preparing}
              className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl bg-[#14213D] px-4 py-3.5 text-[14px] font-extrabold uppercase tracking-[0.04em] text-white transition hover:bg-[#1C2C4F] disabled:cursor-wait disabled:opacity-70 sm:text-[15px]"
            >
              <Send className="h-5 w-5 shrink-0" />
              <span>{preparing ? "Preparing Link..." : "Send Them the Assessment"}</span>
            </button>

            <div className="mt-3 flex items-center justify-center gap-2 text-[12px] text-slate-400 sm:text-[14px]">
              <Lock className="h-4 w-4" />
              <span>Your results stay private. Only the diagnostic link is shared.</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF1FE] sm:h-14 sm:w-14">
                <Link2 className="h-6 w-6 text-[#2563EB] sm:h-7 sm:w-7" />
              </div>
            </div>

            <h2 className="mt-2 text-center text-[20px] font-extrabold leading-tight tracking-tight sm:mt-3 sm:text-[26px]">
              Share the
          <br />
          Professional Leverage Diagnostic
            </h2>
            <p className="mx-auto mt-1.5 max-w-sm text-center text-[12px] leading-[1.5] text-slate-600 sm:mt-2 sm:text-[15px] sm:leading-[1.6]">
              Help a capable professional gain clarity and take their career to the next level.
            </p>
            <div className="mt-2 flex items-center gap-2 sm:mt-3 sm:gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F1F4F9]">
                <Users className="h-4 w-4 text-slate-500" />
              </div>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <p className="mt-2 text-center text-[12px] font-bold sm:mt-3 sm:text-[16px]">Choose how you would like to share it:</p>

            <div className="mt-2 space-y-1.5 sm:mt-3 sm:space-y-2">
              {shareOptions.map(({ key, title, subtitle, rowClass, iconClass, Icon }) => (
                <button key={key} type="button" onClick={() => handleShare(key)} disabled={!referralUrl && !onPrepareReferral} className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left transition disabled:cursor-not-allowed disabled:opacity-60 sm:gap-3 sm:px-3 sm:py-2 ${rowClass}`}>
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white sm:h-10 sm:w-10 ${iconClass}`}>
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-bold text-[#14213D] sm:text-[15px]">{key === "copy" && copied ? "Link Copied!" : title}</p>
                    <p className="text-[10px] text-slate-500 sm:text-[13px]">{subtitle}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-700 sm:h-5 sm:w-5" strokeWidth={2.5} />
                </button>
              ))}
              </div>
                   <div className="mt-1.5 flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 shadow-sm sm:mt-2 sm:gap-3 sm:px-3 sm:py-2">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white sm:h-9 sm:w-9">
                          <LockKeyhole className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={2.4} />
                        </div>

                        <div>
                          <p className="text-[12px] font-bold text-[#071a3b] sm:text-sm">
                            Your results stay private.
                          </p>
                          <p className="text-[10px] text-slate-600 sm:mt-0.5 sm:text-xs">
                            Only the diagnostic link is shared.
                          </p>
                        </div>
                      </div>
            <div className="mt-4 rounded-xl border border-[#F0E3BC] bg-[#FCF6E3] px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="grid grid-cols-[40px_minmax(0,1fr)_96px] items-center gap-2 sm:grid-cols-[48px_minmax(0,1fr)_112px] sm:gap-3">
                <div className="flex justify-center">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7ECCB] sm:h-12 sm:w-12">
                    <Trophy className="h-6 w-6 text-[#D9A215]" strokeWidth={1.8} />
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="text-left text-[14px] font-bold text-[#14213D] sm:text-[15px]">Your Progress</p>

                  <div className="mt-1.5 flex items-center">
                    {Array.from({ length: progress.goal }, (_, index) => (
                      <div key={index} className={`flex items-center ${index < progress.goal - 1 ? "flex-1" : ""}`}>
                        <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[12px] font-bold ${index < completedCount ? "border-[#C9962E] bg-[#D9A215] text-white shadow" : "border-slate-300 bg-white text-slate-500"}`}>
                          {index + 1}
                        </div>

                        {index < progress.goal - 1 && (
                          <div className={`h-px flex-1 ${index < completedCount ? "bg-[#C9962E]" : "bg-slate-300"}`} />
                        )}
                      </div>
                    ))}
                  </div>

                  <p className="mt-1.5 text-left text-[10px] leading-[1.4] text-[#14213D] sm:text-[11px]">
                    {progress.completed}/{progress.goal} invited professionals have completed the diagnostic.
                  </p>
                </div>

                <div className="flex translate-y-1 flex-col items-stretch">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(referralCode ? `/progress?code=${encodeURIComponent(referralCode)}` : "/progress");
                    }}
                    className="flex w-full items-center justify-center gap-1 rounded-lg bg-[#D69E1F] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-[#C79218] sm:gap-1.5 sm:px-3 sm:text-[11px]"
                  >
                    <TrendingUp className="h-4 w-4" />
                    <span className="whitespace-nowrap">Track Progress</span>
                  </button>

                  <p className="mt-1.5 text-center text-[9px] leading-tight text-slate-500">
                    See your invites
                    <br />
                    and progress
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
