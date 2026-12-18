import type { Metadata } from "next";
import { ibAgreement } from "@/content/legal/ib-agreement";
import { LegalPage } from "@/components/pages/LegalPage";

export const metadata: Metadata = {
  title: `${ibAgreement.title} | Elite fx Capital`,
  description: ibAgreement.summary,
};

export default function IbPolicyPage() {
  return <LegalPage doc={ibAgreement} />;
}
