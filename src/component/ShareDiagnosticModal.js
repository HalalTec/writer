import { useEffect, useMemo, useState } from "react";
import {
  X,
  Link,
  Users,
  Copy,
  MessageCircle,
  Mail,
  ChevronRight,
  ShieldCheck,
  Trophy,
  TrendingUp,
} from "lucide-react";

const getReferralCodeFromUrl = (shareUrl) => {
  if (!shareUrl) return "";

  try {
    const url = new URL(shareUrl, window.location.origin);
    return String(url.searchParams.get("code") || "").trim().toUpperCase();
  } catch (error) {
    return "";
  }
};

export default function ShareDiagnosticModal({ onClose, shareUrl = "", resultHeading = "Professional Leverage", resultTitle = "Your Pattern" }) {
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState({ completed: 0, goal: 5 });
  const [progressLoading, setProgressLoading] = useState(false);
  const referralCode = useMemo(() => getReferralCodeFromUrl(shareUrl), [shareUrl]);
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
      onClick: () => openShareUrl(`https://wa.me/?text=${encodedText}`),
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-3 py-4">
      <div className="relative w-full max-w-lg rounded-xl bg-white px-4 py-4 shadow-2xl sm:px-6">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
        >
          <X size={22} />
        </button>

        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
          <Link size={26} className="text-blue-600" />
        </div>

        <h2 className="mt-2 text-center text-[22px] font-extrabold leading-tight text-[#061f46] sm:text-[28px]">
          Share the
          <br />
          {resultHeading}
        </h2>

        <p className="mx-auto mt-2 max-w-md text-center text-[13px] leading-relaxed text-gray-700">
          Invite someone to take the diagnostic through your
          <br className="hidden sm:block" />
          {resultTitle.toLowerCase()}.
        </p>

        <div className="my-3 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <Users size={16} />
          </div>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <h3 className="text-center text-base font-extrabold text-[#061f46]">
          Choose how you would like to share it:
        </h3>

        <div className="mt-2 space-y-2">
          {shareOptions.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title === "Copy Private Link" && copied ? "Copied" : item.title}
                onClick={item.onClick}
                disabled={!shareUrl}
                className={`flex w-full items-center rounded-lg border border-slate-200 ${item.bg} px-3 py-1.5 text-left transition hover:scale-[1.01] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <div
                  className={`mr-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${item.iconBg} text-white`}
                >
                  <Icon size={18} />
                </div>

                <div className="flex-1">
                  <p className="text-sm font-extrabold text-[#061f46]">
                    {item.title === "Copy Private Link" && copied ? "Copied" : item.title}
                  </p>
                  <p className="text-xs text-gray-600">{item.subtitle}</p>
                </div>

                <ChevronRight size={18} className="text-gray-700" />
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center gap-3 rounded-lg border border-gray-100 bg-white px-4 py-2 shadow-sm">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50">
            <ShieldCheck size={20} className="text-blue-600" />
          </div>

          <div>
            <p className="text-sm font-extrabold text-[#061f46]">
              Your results stay private.
            </p>
            <p className="text-xs text-gray-600">
              Only the diagnostic link is shared.
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-[#ead8af] bg-[#fffaf0] p-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fff4d8]">
              <Trophy size={28} className="text-[#d49a10]" />
            </div>

            <div className="flex-1">
              <h4 className="text-sm font-extrabold text-[#061f46]">
                Your Progress
              </h4>

              <div className="mt-1.5 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div key={step} className="flex items-center">
                    <div
                      className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs font-bold ${
                        step <= completedSteps
                          ? "border-[#d49a10] bg-[#d49a10] text-white"
                          : "border-gray-300 bg-white text-gray-600"
                      }`}
                    >
                      {step}
                    </div>

                    {step !== 5 && <div className={`h-px w-4 ${step < completedSteps ? "bg-[#d49a10]" : "bg-gray-300"}`} />}
                  </div>
                ))}
              </div>

              <p className="mt-1.5 text-xs leading-snug text-[#061f46]">
                {progressLoading ? "Loading progress..." : `${progress.completed}/${progress.goal} invited professionals have completed the diagnostic.`}
                <br className="hidden sm:block" />
                Reach 5 completions to receive a complimentary{" "}
                <span className="font-extrabold text-[#c98b10]">
                  FREE 30-minute Professional Leverage Debrief.
                </span>
              </p>
            </div>

            <div className="sm:w-28">
              <button className="flex w-full items-center justify-center gap-1 rounded-lg bg-[#d49a10] px-3 py-2 text-xs font-extrabold text-white shadow-md hover:bg-[#bd870d]">
                <TrendingUp size={14} />
                Track Progress
              </button>

              <p className="mt-2 text-center text-xs leading-snug text-gray-600">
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
