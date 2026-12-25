type EventParams = Record<string, string | number | boolean>

/**
 * Sends an event to Google Analytics through the Google tag set up in app/layout.tsx.
 * Never pass personal details (names, emails, phone numbers): Google Analytics does not allow them.
 */
export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return
  const { gtag } = window as Window & {
    gtag?: (command: "event", name: string, params: EventParams) => void
  }
  gtag?.("event", name, params)
}
