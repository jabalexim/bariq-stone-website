import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Granite Factory, Quarry & Slab Gallery",
  description:
    "Photos of Bariq Stone's granite factories in Chimakurthy, Black Galaxy blocks and slabs, polishing lines and export container loading.",
  alternates: { canonical: "/gallery" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
