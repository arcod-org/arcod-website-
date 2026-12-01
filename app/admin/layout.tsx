import type { Metadata } from "next";

// Keep every admin page (including the login page) out of Google search results.
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return children;
}
