import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Request a Granite Export Quote",
  description:
    "Request an export quote for Black Galaxy and other Indian granite slabs, tiles and blocks. Reply from our export desk by email or WhatsApp. No minimum order.",
  alternates: { canonical: "/contact" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
