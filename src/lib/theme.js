import { useSyncExternalStore } from "react";

// index.html applies the same rule before first paint; keep the key in sync.
const STORAGE_KEY = "riskops-theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set();

const getSavedTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const isDark = () => document.documentElement.classList.contains("dark");

// A saved choice wins; otherwise follow the computer's setting.
const applyTheme = () => {
  const saved = getSavedTheme();
  document.documentElement.classList.toggle(
    "dark",
    saved ? saved === "dark" : systemDark.matches,
  );
  listeners.forEach((notify) => notify());
};

systemDark.addEventListener("change", applyTheme);
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY) applyTheme();
});

const toggleTheme = () => {
  const next = isDark() ? "light" : "dark";
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage is unavailable: the choice lasts until the app is reloaded.
  }
  document.documentElement.classList.toggle("dark", next === "dark");
  listeners.forEach((notify) => notify());
};

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export const useTheme = () => ({
  isDark: useSyncExternalStore(subscribe, isDark),
  toggleTheme,
});
