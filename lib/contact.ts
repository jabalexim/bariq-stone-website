/** Central contact details for the Bariq Stone export desk. */
export const SITE_URL = "https://www.bariqstone.com"
export const EXPORT_EMAIL = "info@bariqstone.com"

/** WhatsApp number in international format without "+" or spaces (Sales & Exports line). */
export const WHATSAPP_NUMBER = "919381958057"

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
