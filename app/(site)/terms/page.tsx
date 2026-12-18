import type { Metadata } from "next";
import LegalPage from "@/components/site/LegalPage";

export const revalidate = 300;
export const metadata: Metadata = { title: "Terms of use", alternates: { canonical: "/terms" } };

export default function Page() {
  return <LegalPage title="Terms of use" textKey="termsText" />;
}
