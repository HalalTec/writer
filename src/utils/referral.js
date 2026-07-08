export const REFERRAL_GOAL = 5;

const PROMPT_KEY = "pl_share_prompted";
const LINK_KEY = "professional_leverage_referral_url";
const CODE_KEY = "professional_leverage_referral_code";
const EMAIL_KEY = "professional_leverage_referral_email";
const SHARED_KEY = "professional_leverage_referral_shared";

export const getReferralCodeFromLink = (referralUrl = "") => {
  try {
    const url = new URL(referralUrl, window.location.origin);
    return String(url.searchParams.get("code") || "").trim().toUpperCase();
  } catch (error) {
    return "";
  }
};

export const rememberReferralLink = (referralUrl = "", email = "") => {
  if (!referralUrl) return;

  try {
    localStorage.setItem(LINK_KEY, referralUrl);
    const code = getReferralCodeFromLink(referralUrl);
    if (code) {
      localStorage.setItem(CODE_KEY, code);
    }
    if (email) {
      localStorage.setItem(EMAIL_KEY, String(email).trim().toLowerCase());
    }
  } catch (storageError) {
    // Non-blocking.
  }
};

export const rememberReferralEmail = (email = "") => {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail) return;

  try {
    localStorage.setItem(EMAIL_KEY, normalizedEmail);
  } catch (storageError) {
    // Non-blocking.
  }
};

export const getStoredReferralEmail = () => {
  try {
    return localStorage.getItem(EMAIL_KEY) || "";
  } catch (storageError) {
    return "";
  }
};

export const getStoredReferralLink = () => {
  try {
    return localStorage.getItem(LINK_KEY) || "";
  } catch (storageError) {
    return "";
  }
};

export const getStoredReferralCode = () => {
  try {
    return localStorage.getItem(CODE_KEY) || getReferralCodeFromLink(getStoredReferralLink());
  } catch (storageError) {
    return "";
  }
};

export const fetchReferralProgress = async (code) => {
  const normalizedCode = String(code || "").trim().toUpperCase();

  if (!normalizedCode) {
    return { code: "", completed: 0, goal: REFERRAL_GOAL, invitations: [] };
  }

  const response = await fetch("/api/referral-progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: normalizedCode }),
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || "Could not load referral progress.");
  }

  return {
    code: data.code || normalizedCode,
    completed: Number(data.completed || 0),
    goal: Number(data.goal || REFERRAL_GOAL),
    invitations: Array.isArray(data.invitations) ? data.invitations : [],
  };
};

const SHARE_MESSAGE =
  "I just took the Professional Leverage Diagnostic, a free 5-minute read on where your career may be carrying hidden friction. Worth a look:";

export const buildShareTargets = (referralUrl = "") => ({
  whatsapp: () => `https://wa.me/?text=${encodeURIComponent(`${SHARE_MESSAGE} ${referralUrl}`)}`,
  email: () =>
    `mailto:?subject=${encodeURIComponent("A 5-minute diagnostic worth taking")}&body=${encodeURIComponent(`${SHARE_MESSAGE}\n\n${referralUrl}`)}`,
  linkedin: () =>
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(referralUrl)}`,
});

export const copyReferralLink = async (referralUrl = "") => {
  if (!referralUrl) return false;

  try {
    await navigator.clipboard.writeText(referralUrl);
    return true;
  } catch (clipboardError) {
    const input = document.createElement("textarea");
    input.value = referralUrl;
    document.body.appendChild(input);
    input.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(input);
    return copied;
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
    // Non-blocking.
  }
};
export const wasReferralShared = () => {
  try {
    return localStorage.getItem(SHARED_KEY) === "1";
  } catch (storageError) {
    return false;
  }
};

export const markReferralShared = () => {
  try {
    localStorage.setItem(SHARED_KEY, "1");
  } catch (storageError) {
    // Non-blocking.
  }
};

