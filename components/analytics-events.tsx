"use client"

import { useEffect } from "react"
import { trackEvent } from "@/lib/analytics"

/** Counts clicks on any WhatsApp link on the site, including links added later. */
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (target.closest('a[href^="https://wa.me/"]')) {
        trackEvent("whatsapp_click", { page_path: window.location.pathname })
      }
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  return null
}
