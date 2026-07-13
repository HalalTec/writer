import { X, Send, Lock, Gift, Lightbulb, Sparkles } from "lucide-react";

export default function ReferralModal({ onClose, referralUrl, onSend, preparing = false }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 px-4">
      <div className="relative w-full max-w-md rounded-xl bg-white px-4 py-5 shadow-2xl sm:px-6">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
          aria-label="Close referral prompt"
        >
          <X size={22} />
        </button>

        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-50">
          <div className="relative text-[#08244a]">
            <Sparkles className="absolute -top-2 left-5 text-[#c98b10]" size={14} />
            <span className="text-3xl">🧗</span>
          </div>
        </div>

        <h2 className="text-center text-2xl font-extrabold tracking-tight text-[#061f46] sm:text-3xl">
          Someone came to mind?
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-relaxed text-gray-700">
          You probably know someone who is capable,
          <br className="hidden sm:block" />
          but whose career isn’t fully reflecting what they can do.
        </p>

        <div className="mt-5 flex items-center gap-3 rounded-lg bg-blue-50 px-4 py-4">
          <Lightbulb className="shrink-0 text-blue-600" size={34} strokeWidth={1.8} />
          <p className="text-sm leading-relaxed text-[#061f46] sm:text-base">
            If this diagnostic helped you see something important, it may help
            them too.
          </p>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-lg border border-[#ead8af] bg-[#fffaf0] px-4 py-4">
          <Gift className="shrink-0 text-[#c98b10]" size={40} strokeWidth={1.8} />

          <div className="hidden h-14 w-px bg-[#e2d5ba] sm:block" />

          <div>
            <p className="text-sm leading-relaxed text-gray-900 sm:text-base">
              Help 5 professionals complete the assessment
              <br />
              and we’ll thank you with a
            </p>

            <p className="mt-1 text-xl font-extrabold text-[#c98b10] sm:text-2xl">
              FREE 30-minute
            </p>

            <p className="text-lg font-extrabold text-[#061f46] sm:text-xl">
              Professional Leverage Debrief™.
            </p>
          </div>
        </div>

        <button type="button" onClick={onSend} disabled={preparing} className="mt-5 flex w-full items-center justify-center gap-3 rounded-lg bg-[#061f46] px-4 py-3 text-sm font-extrabold uppercase text-white shadow-lg transition hover:bg-[#092b60] disabled:cursor-wait disabled:opacity-60 sm:text-base">
          <Send size={22} />
          {preparing ? "Preparing link..." : referralUrl ? "Send them the assessment" : "Send them the assessment"}
        </button>

        <div className="mt-4 flex items-center justify-center gap-2 text-center text-gray-500">
          <Lock size={14} />
          <p className="text-xs sm:text-sm">
            Your results stay private. Only the diagnostic link is shared.
          </p>
        </div>
      </div>
    </div>
  );
}
