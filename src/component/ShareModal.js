import { useEffect, useState } from "react";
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
} from "lucide-react";
import { copyReferralLink, getCompletions, shareTargets, REFERRAL_GOAL } from "../utils/referral";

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

const StairsIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14" aria-hidden="true">
    <path d="M45 12l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2 1.2-3Z" fill="#D9A215" />
    <path d="M37 10.5v3M40.5 12l-1.6 1.6M33.5 12l1.6 1.6" stroke="#D9A215" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="24" cy="24" r="3.2" stroke="#14213D" strokeWidth="2.4" />
    <circle cx="40" cy="20" r="3.2" stroke="#14213D" strokeWidth="2.4" />
    <path d="M24 27.5v7l-4.5 7M24 34l4 6M40 23.5v6.5l-4 7M40 30l4.5 6M27 31l6-3.5M28 30l9-2" stroke="#14213D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 52h10v-8h10v-8h10v-8h10" stroke="#14213D" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HeadBulbIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
    <path d="M20 40v-5.5c-4.7-1.8-8-6.3-8-11.5A12.3 12.3 0 0 1 24.3 10.7c6.4 0 11.7 5 11.7 11.6 0 2-.5 3.5-1.3 5l3 5.2c.4.8-.1 1.8-1 1.8h-3.4V38c0 1.1-.9 2-2 2h-3" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24.5 27.5c2.5 0 4.5-2 4.5-4.5s-2-4.5-4.5-4.5-4.5 2-4.5 4.5" stroke="#2563EB" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M24.5 27.5v2.5M22.6 22.5h3.8" stroke="#2563EB" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M24.5 7.5v-3M31.5 9.5l1.8-2.4M17.5 9.5l-1.8-2.4M36.5 14.5l2.7-1.2M12.5 14.5l-2.7-1.2" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const shareOptions = [
  {
    key: "copy",
    title: "Copy Private Link",
    subtitle: "Share anywhere",
    rowClass: "bg-[#EAF1FE] hover:bg-[#DFEAFD]",
    iconClass: "bg-[#2563EB]",
    Icon: Link2,
  },
  {
    key: "whatsapp",
    title: "Send via WhatsApp",
    subtitle: "Share in chats or groups",
    rowClass: "bg-[#E9F9EF] hover:bg-[#DCF5E6]",
    iconClass: "bg-[#22C55E]",
    Icon: WhatsAppIcon,
  },
  {
    key: "email",
    title: "Send via Email",
    subtitle: "Send a personal message",
    rowClass: "bg-[#F7EDFA] hover:bg-[#F2E2F8]",
    iconClass: "bg-[#A855F7]",
    Icon: Mail,
  },
  {
    key: "linkedin",
    title: "Send via LinkedIn",
    subtitle: "Share with your network",
    rowClass: "bg-[#EAF1FE] hover:bg-[#DFEAFD]",
    iconClass: "bg-[#0A66C2]",
    Icon: LinkedInIcon,
  },
];

export default function ShareModal({ open, onClose }) {
  const navigate = useNavigate();
  const [step, setStep] = useState("prompt");
  const [copied, setCopied] = useState(false);
  const completedCount = getCompletions().length;

  useEffect(() => {
    if (open) {
      setStep("prompt");
      setCopied(false);
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  if (!open) return null;

  const handleShare = async (key) => {
    if (key === "copy") {
      const ok = await copyReferralLink();
      setCopied(ok);
      setTimeout(() => setCopied(false), 2000);
      return;
    }
    window.open(shareTargets[key](), "_blank", "noopener");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-full w-full max-w-[560px] overflow-y-auto rounded-2xl bg-white px-6 py-8 text-[#14213D] shadow-2xl sm:px-9"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 text-slate-400 transition hover:text-slate-600"
        >
          <X className="h-6 w-6" strokeWidth={2.5} />
        </button>

        {step === "prompt" ? (
          <>
            <div className="flex justify-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#F4F6FA]">
                <StairsIcon />
              </div>
            </div>

            <h2 className="mt-5 text-center text-[30px] font-extrabold leading-tight tracking-tight sm:text-[36px]">
              Someone came to mind?
            </h2>

            <p className="mx-auto mt-3 max-w-md text-center text-[15px] leading-[1.6] text-slate-600 sm:text-[16px]">
              You probably know someone who is capable,
              but whose career isn&rsquo;t fully reflecting what they can do.
            </p>

            <div className="mt-7 flex items-center gap-4 rounded-2xl bg-[#E8EEFB] px-5 py-5 sm:px-6">
              <div className="shrink-0">
                <HeadBulbIcon />
              </div>
              <p className="text-[14px] font-medium leading-[1.55] text-[#14213D] sm:text-[16px]">
                If this diagnostic helped you see something important,
                it may help them too.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-5 rounded-2xl bg-[#FBF4DE] px-5 py-6 sm:px-6">
              <Gift className="h-14 w-14 shrink-0 text-[#C9962E]" strokeWidth={1.8} />
              <div className="border-l border-[#E5D9AE] pl-5">
                <p className="text-[14px] leading-[1.55] text-[#14213D] sm:text-[16px]">
                  <span className="font-bold">Help {REFERRAL_GOAL} professionals</span> complete the
                  assessment and we&rsquo;ll thank you with a
                </p>
                <p className="mt-1 text-[24px] font-extrabold leading-tight text-[#C9962E] sm:text-[28px]">
                  FREE 30-minute
                </p>
                <p className="text-[15px] font-bold text-[#14213D] sm:text-[17px]">
                  Professional Leverage Debrief™.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep("share")}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-[#14213D] px-4 py-5 text-[15px] font-extrabold uppercase tracking-[0.04em] text-white transition hover:bg-[#1C2C4F] sm:text-[17px]"
            >
              <Send className="h-5 w-5 shrink-0" />
              <span>Send Them the Assessment</span>
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-[13px] text-slate-400 sm:text-[14px]">
              <Lock className="h-4 w-4" />
              <span>Your results stay private. Only the diagnostic link is shared.</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF1FE]">
                <svg viewBox="0 0 44 44" fill="none" className="h-10 w-10" aria-hidden="true">
                  <path d="M18.5 25.5a6 6 0 0 0 8.5.6l4.5-4a6 6 0 1 0-8-9l-2 1.8" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M25.5 20.5a6 6 0 0 0-8.5-.6l-4.5 4a6 6 0 1 0 8 9l2-1.8" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M30 7.5l1-2.8M34.5 10l2-2M36.5 14.5l2.8-.8" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <h2 className="mt-4 text-center text-[26px] font-extrabold leading-tight tracking-tight sm:text-[30px]">
              Share the
              <br />
              Professional Leverage Diagnostic
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-center text-[14px] leading-[1.6] text-slate-600 sm:text-[16px]">
              Help a capable professional gain clarity
              and take their career to the next level.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F4F9]">
                <Users className="h-4 w-4 text-slate-500" />
              </div>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <p className="mt-4 text-center text-[16px] font-bold sm:text-[18px]">
              Choose how you&rsquo;d like to share it:
            </p>

            <div className="mt-4 space-y-3">
              {shareOptions.map(({ key, title, subtitle, rowClass, iconClass, Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleShare(key)}
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition ${rowClass}`}
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white ${iconClass}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-bold text-[#14213D] sm:text-[17px]">
                      {key === "copy" && copied ? "Link Copied!" : title}
                    </p>
                    <p className="text-[13px] text-slate-500 sm:text-[14px]">{subtitle}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-700" strokeWidth={2.5} />
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-xl bg-[#F3F7FC] px-4 py-4">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                <svg viewBox="0 0 24 24" fill="#2563EB" className="h-9 w-9" aria-hidden="true">
                  <path d="M12 2 4 5v6c0 5.25 3.4 10.15 8 11 4.6-.85 8-5.75 8-11V5l-8-3Z" />
                </svg>
                <Lock className="absolute h-3.5 w-3.5 text-white" strokeWidth={3} />
              </div>
              <p className="text-[13px] leading-[1.5] text-slate-600 sm:text-[14px]">
                <span className="font-bold text-[#14213D]">Your results stay private.</span>
                <br />
                Only the diagnostic link is shared.
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-[#F0E3BC] bg-[#FCF6E3] px-5 py-5">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4 sm:block">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#F7ECCB]">
                    <Trophy className="h-8 w-8 text-[#D9A215]" strokeWidth={1.8} />
                  </div>
                  <p className="text-[17px] font-bold text-[#14213D] sm:hidden">Your Progress</p>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="hidden text-[17px] font-bold text-[#14213D] sm:block">Your Progress</p>
                  <div className="mt-3 flex items-center">
                    {Array.from({ length: REFERRAL_GOAL }, (_, index) => (
                      <div key={index} className="flex items-center">
                        {index > 0 && <div className="h-[2px] w-5 bg-slate-300 sm:w-7" />}
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full border text-[14px] font-bold ${
                            index < Math.max(completedCount, 1)
                              ? "border-[#C9962E] bg-[#D9A215] text-white shadow"
                              : "border-slate-300 bg-white text-slate-500"
                          }`}
                        >
                          {index + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-[13px] leading-[1.6] text-[#14213D] sm:text-[14px]">
                    Invite {REFERRAL_GOAL} professionals who complete the diagnostic
                    and receive a complimentary{" "}
                    <span className="font-bold text-[#C9962E]">(FREE) 30-minute Professional Leverage Debrief™.</span>
                  </p>
                </div>

                <div className="shrink-0 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/referrals");
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D69E1F] px-5 py-3 text-[14px] font-bold text-white transition hover:bg-[#C79218] sm:w-auto"
                  >
                    <TrendingUp className="h-4 w-4" />
                    <span>Track Progress</span>
                  </button>
                  <p className="mt-2 text-[12px] leading-[1.4] text-slate-500">
                    See your invites
                    <br className="hidden sm:block" /> and progress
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
