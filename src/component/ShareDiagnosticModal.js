import { useEffect, useMemo, useState } from "react";
import {
  X,
  Link,
  Users,
  Copy,
  MessageCircle,
  Mail,
  ChevronRight,
  LockKeyhole,
  Trophy,
  TrendingUp,
} from "lucide-react";
import { buildRandomWhatsAppShareUrl, getReferralCodeFromLink } from "../utils/referral";


export default function ShareDiagnosticModal({ onClose, shareUrl = "", resultHeading = "Professional Leverage", resultTitle = "Your Pattern" }) {
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState({ completed: 0, goal: 5 });
  const [progressLoading, setProgressLoading] = useState(false);
  const referralCode = useMemo(() => getReferralCodeFromLink(shareUrl), [shareUrl]);
  const completedSteps = Math.min(progress.completed, progress.goal);
  const encodedUrl = encodeURIComponent(shareUrl);
  const shareSubject = `Professional Leverage Diagnostic: ${resultHeading}`;
  const shareText = `I thought of you after seeing this Professional Leverage Diagnostic result: ${resultHeading}. You can take the diagnostic here: ${shareUrl}`;
  const encodedText = encodeURIComponent(shareText);
  const encodedSubject = encodeURIComponent(shareSubject);

  useEffect(() => {
    if (!referralCode) return;

    let cancelled = false;
    setProgressLoading(true);

    fetch("/api/referral-progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: referralCode }),
    })
      .then(async (response) => {
        const data = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(data?.error || "Could not load referral progress.");
        }

        return data;
      })
      .then((data) => {
        if (cancelled) return;
        setProgress({ completed: Number(data.completed || 0), goal: Number(data.goal || 5) });
      })
      .catch((error) => {
        if (!cancelled) {
          console.error("Referral progress load error:", error);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setProgressLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [referralCode]);

  const copyShareLink = async () => {
    if (!shareUrl) return;

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      window.prompt("Copy this diagnostic link:", shareUrl);
    }
  };

  const openShareUrl = (url) => {
    if (!shareUrl) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const shareOptions = [
    {
      title: "Copy Private Link",
      subtitle: "Share anywhere",
      icon: Copy,
      bg: "bg-blue-50",
      iconBg: "bg-blue-600",
      onClick: copyShareLink,
    },
    {
      title: "Send via WhatsApp",
      subtitle: "Share in chats or groups",
      icon: MessageCircle,
      bg: "bg-green-50",
      iconBg: "bg-green-500",
      onClick: () => openShareUrl(buildRandomWhatsAppShareUrl(shareUrl)),
    },
    {
      title: "Send via Email",
      subtitle: "Send a personal message",
      icon: Mail,
      bg: "bg-purple-50",
      iconBg: "bg-purple-600",
      onClick: () => {
        if (!shareUrl) return;
        window.location.href = `mailto:?subject=${encodedSubject}&body=${encodedText}`;
      },
    },
    {
      title: "Send via LinkedIn",
      subtitle: "Share with your network",
      icon: Link,
      bg: "bg-sky-50",
      iconBg: "bg-sky-700",
      onClick: () => openShareUrl(`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-2 py-2 sm:px-3 sm:py-3">
      <div className="relative max-h-[calc(100vh-1rem)] w-full max-w-[370px] overflow-y-auto rounded-xl bg-white px-3 py-2.5 shadow-2xl sm:max-h-[calc(100vh-1.5rem)] sm:max-w-md sm:px-5 sm:py-3">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-gray-500 hover:text-gray-800"
        >
          <X size={20} />
        </button>

        <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 sm:h-10 sm:w-10">
          <Link className="h-5 w-5 text-blue-600 sm:h-[22px] sm:w-[22px]" />
        </div>

        <h2 className="mt-1 text-center text-[18px] font-extrabold leading-tight text-[#061f46] sm:mt-1.5 sm:text-[24px]">
          Share the
          <br />
          Professional Leverage Diagnostic
        </h2>

        <p className="mx-auto mt-1 max-w-md text-center text-[12px] leading-relaxed text-gray-700 sm:mt-1.5 sm:text-[13px]">
          Invite someone to take the diagnostic through your
          <br className="hidden sm:block" />
          {resultTitle.toLowerCase()}.
        </p>

        <div className="my-2 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <Users size={14} />
          </div>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <h3 className="text-center text-[12px] font-extrabold text-[#061f46] sm:text-[15px]">
          Choose how you would like to share it:
        </h3>

        <div className="mt-1 space-y-1 sm:mt-1.5 sm:space-y-1.5">
          {shareOptions.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title === "Copy Private Link" && copied ? "Copied" : item.title}
                onClick={item.onClick}
                disabled={!shareUrl}
                className={`flex w-full items-center rounded-lg border border-slate-200 ${item.bg} px-2.5 py-1 text-left transition sm:px-3 hover:scale-[1.01] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <div
                  className={`mr-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full sm:mr-2.5 sm:h-7 sm:w-7 ${item.iconBg} text-white`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>

                <div className="flex-1">
                  <p className="text-[12px] font-extrabold text-[#061f46] sm:text-sm">
                    {item.title === "Copy Private Link" && copied ? "Copied" : item.title}
                  </p>
                  <p className="text-[10px] text-gray-600 sm:text-xs">{item.subtitle}</p>
                </div>

                <ChevronRight size={16} className="text-gray-700" />
              </button>
            );
          })}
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
        <div className="mt-2 rounded-lg border border-[#ead8af] bg-[#fffaf0] px-3 py-2.5 shadow-sm">
          <div className="grid grid-cols-[40px_minmax(0,1fr)_96px] items-center gap-2 sm:grid-cols-[48px_minmax(0,1fr)_108px] sm:gap-2.5">
            <div className="flex justify-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff4d8] sm:h-12 sm:w-12">
                <Trophy size={28} strokeWidth={2} className="text-[#d49a10]" />
              </div>
            </div>

            <div className="min-w-0">
              <h4 className="text-left text-sm font-extrabold text-[#061f46]">
                Your Progress
              </h4>

              <div className="mt-1.5 flex items-center">
                {[1, 2, 3, 4, 5].map((step) => {
                  const isCompleted = step <= completedSteps;

                  return (
                    <div key={step} className={`flex items-center ${step !== 5 ? "flex-1" : ""}`}>
                      <div
                        className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                          isCompleted
                            ? "border-[#d49a10] bg-[#d49a10] text-white shadow-[0_0_0_3px_rgba(212,154,16,0.12)]"
                            : "border-gray-300 bg-white text-gray-600"
                        }`}
                      >
                        {step}
                      </div>

                      {step !== 5 && (
                        <div className={`h-px flex-1 ${step < completedSteps ? "bg-[#d49a10]" : "bg-gray-300"}`} />
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="mt-1.5 text-left text-[10px] leading-[1.4] text-[#061f46]">
                {progressLoading
                  ? "Loading progress..."
                  : `${progress.completed}/${progress.goal} invited professionals have completed the diagnostic.`}
              </p>
            </div>

            <div className="flex flex-col items-stretch">
              <button
                type="button"
                className="flex w-full items-center justify-center gap-1 rounded-md bg-[#d49a10] px-2 py-1.5 text-[10px] font-extrabold text-white shadow-md transition hover:bg-[#bd870d] sm:gap-1.5 sm:px-3 sm:text-[11px]"
              >
                <TrendingUp size={14} strokeWidth={2.4} />
                <span className="whitespace-nowrap">Track Progress</span>
              </button>

              <p className="mt-1.5 text-center text-[9px] leading-tight text-gray-600">
                See your invites
                <br />
                and progress
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
