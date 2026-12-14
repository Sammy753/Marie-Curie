// src/component/visitCounter.js
//
// Powers the black badge on the home page: how many times people have
// visited the site.
//
// • With a CounterAPI account configured (see .env.example) the number is
//   shared by ALL visitors.
// • Without it, the number is stored in this browser only (localStorage),
//   so it only counts that one person's own visits.
//
// A visit is counted once per browser session (refreshing the page or
// navigating around does not add to it). To count every page load instead,
// delete the SESSION_FLAG lines in registerVisit().

const WORKSPACE = import.meta.env.VITE_COUNTER_WORKSPACE;
const API_KEY = import.meta.env.VITE_COUNTER_KEY;
const COUNTER_NAME = import.meta.env.VITE_COUNTER_NAME || "m-curie-visits";

const API_BASE = "https://api.counterapi.dev/v2";
const SESSION_FLAG = "mcurie_visit_counted";
const LOCAL_COUNT = "mcurie_visit_count";
const LAST_KNOWN = "mcurie_last_known_count";

function safeGet(store, key) {
  try {
    return store.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(store, key, value) {
  try {
    store.setItem(key, value);
  } catch {
    /* storage blocked (private mode etc.) – ignore */
  }
}

// CounterAPI v2: GET /:workspace/:name/up  (adds 1)  and  GET /:workspace/:name  (reads)
async function callCounter(path) {
  const res = await fetch(`${API_BASE}/${WORKSPACE}/${COUNTER_NAME}${path}`, {
    headers: API_KEY ? { Authorization: `Bearer ${API_KEY}` } : {},
  });
  if (!res.ok) throw new Error(`Counter API responded ${res.status}`);
  const json = await res.json();

  // the response nests the numbers under `data`; be tolerant of small shape changes
  const n = json?.data?.up_count ?? json?.value ?? json?.count ?? json?.Count;
  if (typeof n !== "number") throw new Error("Unexpected counter response");
  return n;
}

function localCount(shouldAdd) {
  let count = Number(safeGet(localStorage, LOCAL_COUNT)) || 0;
  if (shouldAdd) {
    count += 1;
    safeSet(localStorage, LOCAL_COUNT, String(count));
  }
  return count;
}

/**
 * Registers this visit (once per session) and resolves to the total.
 * Never resolves to nothing: if the shared counter can't be reached it
 * falls back to this browser's own count.
 */
export async function registerVisit() {
  const shouldAdd = safeGet(sessionStorage, SESSION_FLAG) !== "1";
  // flag it straight away so React dev mode (which runs effects twice)
  // can't count the same visit two times
  if (shouldAdd) safeSet(sessionStorage, SESSION_FLAG, "1");

  // ---- shared counter (all visitors) ----
  if (WORKSPACE) {
    try {
      const total = await callCounter(shouldAdd ? "/up" : "");
      safeSet(localStorage, LAST_KNOWN, String(total));
      return total;
    } catch (err) {
      console.warn("[visitCounter] shared counter failed, using this browser's count:", err);
      const last = Number(safeGet(localStorage, LAST_KNOWN));
      if (Number.isFinite(last) && last > 0) return last;
      return localCount(shouldAdd);
    }
  }

  // ---- local counter (this browser only) ----
  return localCount(shouldAdd);
}

/** 7 -> "007", 1234 -> "1234", 12500 -> "12K" so it always fits the badge. */
export function formatCount(n) {
  if (n == null) return "···";
  if (n < 10000) return String(n).padStart(3, "0");
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
}