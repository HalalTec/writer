export const REFERRAL_GOAL = 5;

const CODE_KEY = "pl_referral_code";
const PROMPT_KEY = "pl_share_prompted";

export const getReferralCode = () => {
  try {
    let code = localStorage.getItem(CODE_KEY);
    if (!code) {
      code = Array.from({ length: 6 }, () =>
        "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]
      ).join("");
      localStorage.setItem(CODE_KEY, code);
    }
    return code;
  } catch (storageError) {
    return "INVITE";
  }
};

export const getReferralLink = () =>
  `${window.location.origin}/?ref=${getReferralCode()}`;

const SHARE_MESSAGE =
  "I just took the Professional Leverage Blind Spot Diagnostic™ — a free 5-minute read on where your career may be carrying hidden friction. Worth a look:";

export const shareTargets = {
  whatsapp: () =>
    `https://wa.me/?text=${encodeURIComponent(`${SHARE_MESSAGE} ${getReferralLink()}`)}`,
  email: () =>
    `mailto:?subject=${encodeURIComponent(
      "A 5-minute diagnostic worth taking"
    )}&body=${encodeURIComponent(`${SHARE_MESSAGE}\n\n${getReferralLink()}`)}`,
  linkedin: () =>
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getReferralLink())}`,
};

export const copyReferralLink = async () => {
  const link = getReferralLink();
  try {
    await navigator.clipboard.writeText(link);
    return true;
  } catch (clipboardError) {
    const input = document.createElement("textarea");
    input.value = link;
    document.body.appendChild(input);
    input.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(input);
    return copied;
  }
};

// Completions come from the backend once referral tracking is wired up.
// Until then this reads a local list so the UI stays data-driven, and
// `?demo=1` on /referrals previews the populated design.
export const getCompletions = ({ demo = false } = {}) => {
  if (demo) {
    return [
      { name: "Sarah M.", email: "sarah.m@email.com", when: "Yesterday" },
      { name: "David A.", email: "david.a@email.com", when: "2 days ago" },
    ];
  }
  try {
    return JSON.parse(localStorage.getItem("pl_referral_completions")) || [];
  } catch (parseError) {
    return [];
  }
};

export const wasSharePrompted = () => {
  try {
    return sessionStorage.getItem(PROMPT_KEY) === "1";
  } catch (storageError) {
    return false;
  }
};

export const markSharePrompted = () => {
  try {
    sessionStorage.setItem(PROMPT_KEY, "1");
  } catch (storageError) {
    /* non-blocking */
  }
};
