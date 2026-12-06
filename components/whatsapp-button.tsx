import { whatsappLink } from "@/lib/contact"

/** Floating WhatsApp button shown on every page for quick export enquiries. */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hello Bariq Stone, I would like a quote for granite export.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with the Bariq Stone export desk on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/40 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M16.004 3C9.374 3 4 8.373 4 15.002c0 2.293.65 4.53 1.88 6.47L4 29l7.73-1.84a11.95 11.95 0 0 0 4.274.79h.004C22.63 27.95 28 22.577 28 15.948 28 9.32 22.633 3 16.004 3Zm0 22.73h-.003a9.9 9.9 0 0 1-5.04-1.38l-.36-.214-4.59 1.09 1.11-4.47-.236-.37a9.86 9.86 0 0 1-1.52-5.384c0-5.46 4.44-9.9 9.9-9.9 5.46 0 9.64 4.98 9.64 10.44 0 5.46-4.44 10.188-9.9 10.188Zm5.43-7.41c-.297-.149-1.758-.868-2.03-.967-.273-.1-.471-.149-.67.149-.198.297-.768.967-.942 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51l-.57-.01c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  )
}
