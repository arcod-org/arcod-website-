import type { Metadata } from "next";
import LegalPage from "@/components/site/LegalPage";

export const revalidate = 300;
export const metadata: Metadata = { title: "Donation refund policy", alternates: { canonical: "/refund-policy" } };

export default function Page() {
  return <LegalPage title="Donation refund policy" textKey="refundText" />;
}
