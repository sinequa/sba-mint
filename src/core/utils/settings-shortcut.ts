/**
 * Opens the settings dialog. `Meta` is the Mac spelling: both are registered (in `app.ts`), and the
 * user menu displays the one that matches the platform.
 */
export const SETTINGS_SHORTCUT_COMBOS = ["Control+,", "Meta+,"] as const;

/**
 * Whether the keyboard is an Apple one, which decides ⌘ against Ctrl in what is displayed.
 *
 * `navigator.platform` is deprecated. `navigator.userAgentData.platform` replaces it where it exists
 * (Chromium: "macOS"); the other engines have no equivalent, so the user agent string is the fallback.
 * An iPad in desktop mode reports itself as a Mac there, which is the right answer for its hardware
 * keyboard. Never used to *restrict* a shortcut — both combinations stay registered.
 */
export function isApplePlatform(): boolean {
  if (typeof navigator === "undefined") return false;
  const platform = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform || navigator.userAgent;
  return /Mac|iPhone|iPad|iPod/.test(platform);
}
