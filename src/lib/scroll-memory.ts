const SCROLL_KEY = "lisay:scroll:";
const RESTORE_KEY = "lisay:restore-scroll";

/** Fired after route transition scroll restore / remount. */
export const PAGE_READY_EVENT = "lisay:page-ready";

export function notifyPageReady() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(PAGE_READY_EVENT));
}

export function saveScroll(path: string, y = typeof window !== "undefined" ? window.scrollY : 0) {
  try {
    sessionStorage.setItem(`${SCROLL_KEY}${path}`, String(y));
  } catch {
    /* ignore */
  }
}

export function readScroll(path: string) {
  try {
    const raw = sessionStorage.getItem(`${SCROLL_KEY}${path}`);
    if (raw == null) return null;
    const y = Number(raw);
    return Number.isFinite(y) ? y : null;
  } catch {
    return null;
  }
}

export function markScrollRestore() {
  try {
    sessionStorage.setItem(RESTORE_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function consumeScrollRestore() {
  try {
    if (sessionStorage.getItem(RESTORE_KEY) !== "1") return false;
    sessionStorage.removeItem(RESTORE_KEY);
    return true;
  } catch {
    return false;
  }
}
