/**
 * The cross-border notice shown to visitors from the EU and the UK
 * (client instruction, 30 November 2026). They must confirm it before they can
 * use the site. See `RegionGate.tsx` and `src/app/api/region/route.ts`.
 *
 * The wording is adapted from a reference notice the client supplied, with
 * these changes, all deliberate:
 *   - No regulator, licence or registration number: the company holds no
 *     licence (copying the reference's would be a false regulatory claim) and
 *     the registration number is not published, by instruction.
 *   - "Our regulator differs from yours" became "not authorised in your
 *     country", plus the lost-protections line — the honest version for an
 *     unlicensed firm.
 *   - Links only to documents that are published (no Order Execution Policy
 *     or Complaints Procedure yet).
 *   - "Maybe later" became "Leave": not confirming must not let anyone in.
 *
 * Bump `version` whenever the wording changes, so everyone is asked again.
 *
 * REVIEW: a self-declared "own initiative" confirmation reduces, but does not
 * remove, the risk of serving EU/UK retail clients without a licence (ESMA
 * reverse-solicitation Q&A; FCA, s.21 FSMA). The client chose the notice
 * without blocking EU/UK sign-ups on 30 November 2026.
 */

/**
 * The EU 27 and the United Kingdom only (client instruction, 15 December 2026:
 * "only in the European Union and UK"). "GB" is the whole UK — England,
 * Scotland, Wales and Northern Ireland share one country code.
 */
export const EU_UK = new Set([
  // EU
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
  "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  // United Kingdom
  "GB",
]);

type Part = string | { label: string; href: string };

export const regionNotice = {
  version: 1,
  title: "Local restrictions / Cross-border services",
  welcome: "Welcome to Elite fx Capital.",
  important: "IMPORTANT NOTICE",
  paragraphs: [
    ["The website elitecapital.global is owned and operated by Elite fx Capital Ltd., an International Business Company registered in Saint Lucia."],
    ["Elite fx Capital Ltd. is not authorised or regulated by any financial regulator in your country of residence. The protections available under your local rules, including any investor compensation or ombudsman scheme, may not apply to you. Access to our services may be restricted where you live. It is your responsibility to make sure that using our services complies with the laws and regulations of your jurisdiction before you proceed. Nothing on this website, including any translation, is an offer, solicitation or invitation to trade. You are solely responsible for your own investment decisions."],
    ["Elite fx Capital does not offer services to residents of certain jurisdictions, including the United States, Canada, Iran, North Korea and others listed under Regional Restrictions."],
    ["For more information, email ", { label: "info@elitecapital.global", href: "mailto:info@elitecapital.global" }, " or read our ", { label: "legal documents", href: "/compliance" }, "."],
  ] as Part[][],
  /** Shown in bold: the reverse-solicitation confirmation. */
  initiative:
    "By proceeding, you confirm that you are visiting this website on your own initiative, and that Elite fx Capital Ltd., its affiliates, directors, officers, employees and partners have not solicited, recommended or encouraged you to do so.",
  read: [
    "By proceeding, you confirm that you have read and understood the ",
    { label: "Client Agreement", href: "/legal/client-agreement" },
    ", the ",
    { label: "Risk Disclosure Notice", href: "/legal/risk-disclosure" },
    " and the ",
    { label: "Privacy Policy", href: "/legal/privacy-policy" },
    ".",
  ] as Part[],
  risk: "CFDs are complex instruments and carry a high risk of losing money rapidly due to leverage.",
  leave: "Leave",
  confirm: "I confirm and continue",
  /** Where "Leave" goes. Any neutral page off this site. */
  leaveHref: "https://www.google.com",
};
