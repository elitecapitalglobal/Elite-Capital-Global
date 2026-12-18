import type { LegalDocument } from "./types";

/**
 * Web version of "Elite FX Capital – Introducing Broker Agreement" (V1.0
 * draft, effective 20 October 2026), supplied on 18 December 2026. The client
 * calls it the "IB Policy", so menus use that label; the title stays the
 * document's own because its text refers to itself as "this Agreement".
 *
 * Wording is the PDF's, clause for clause, with one change: 1.1(a) names the
 * company as "Elite fx Capital Ltd.", as every other legal page does.
 *
 * REVIEW, raised with the client and deliberately not altered here:
 *   - Schedule 1: Silver and Gold have the same threshold ("1 Lots").
 *   - 7.1(d) says losses can exceed the amount invested; Client Agreement 5.7
 *     (negative balance protection) says they cannot.
 *   - 7.1(h) and Schedule 2 D rely on Brand and Compliance Guidelines that are
 *     not published; Schedule 2 relies on a "Become a Partner" form that the
 *     site does not have.
 *   - 1.1(a) trading name "Elite Capital" differs from the other documents.
 *   - The version is still marked "draft".
 */
export const ibAgreement: LegalDocument = {
  title: "Introducing Broker Agreement",
  summary:
    "The terms for introducing brokers who refer clients to Elite fx Capital: obligations, client attribution, commission and termination.",
  meta: "Version 1.0 (draft) · Effective 20 October 2026 · Next review 30 June 2027",
  pdf: "/documents/elite-fx-capital-introducing-broker-agreement.pdf",
  sections: [
    {
      id: "parties-and-background",
      title: "1. Parties and background",
      blocks: [
        "1.1 This Introducing Broker Agreement (the “Agreement”) is made between:",
        {
          list: [
            "(a) Elite fx Capital Ltd., trading as “Elite Capital”, a company incorporated in Saint Lucia. The Company operates through its website www.elitecapital.global (the “Website”); and",
            "(b) the individual or legal entity whose application to join the Company’s Introducing Broker programme has been approved by the Company (the “Introducing Broker”, the “IB” or “you”).",
          ],
        },
        "1.2 The Company and the IB are each a “Party” and together the “Parties”.",
        "1.3 The Company offers trading in contracts for difference and related products to its clients. The IB has a network of contacts who may wish to become clients of the Company. The Parties wish to set out the terms on which the IB will refer prospective clients to the Company and the commission the Company will pay for those referrals.",
      ],
    },
    {
      id: "acceptance-of-this-agreement",
      title: "2. Acceptance of this Agreement",
      blocks: [
        "2.1 You accept this Agreement by submitting the IB application form and ticking the acceptance box or clicking “I agree” or a similar button, on the Website or in the IB Portal.",
        "2.2 You also accept this Agreement, and are bound by it, if you refer clients to the Company, use the IB Portal or a Tracking Link, or receive any Commission.",
        "2.3 This Agreement becomes binding on the Effective Date. Your electronic acceptance has the same effect as a handwritten signature, to the extent the law allows.",
        "2.4 Any commission addendum, Partner Level confirmation or other written terms the Company sends you about your IB account form part of this Agreement.",
      ],
    },
    {
      id: "definitions",
      title: "3. Definitions",
      blocks: [
        "In this Agreement, the following words have these meanings:",
        {
          list: [
            "Active Introduced Client: an Introduced Client who makes at least one Completed Trade in a calendar month.",
            "Business Day: a day, other than a Saturday, Sunday or public holiday, on which banks in Saint Lucia are open for business.",
            "Client Agreement: the Company’s terms of business for clients, with its policies and disclosures, as published on the Website and updated from time to time.",
            "Commission: the amount the Company pays the IB for the trading of Active Introduced Clients, calculated under Clause 10 and the Commission Schedule.",
            "Commission Schedule: Schedule 1 to this Agreement, together with any rates shown in the IB Portal or confirmed to the IB in writing.",
            "Completed Trade: a position on an Eligible Instrument that an Introduced Client has both opened and closed (one round turn).",
            "Effective Date: the date the Company notifies the IB that its application has been approved.",
            "Eligible Instrument: XAUUSD (gold against the US dollar) and any other instrument listed as eligible in the Commission Schedule.",
            "IB Portal: the online area the Company provides to the IB to view Introduced Clients, trading volume, Commission and withdrawals.",
            "IB Wallet: the balance in the IB Portal to which Commission is credited.",
            "Introduced Client: a person who opens a live trading account with the Company through the IB’s Tracking Link or IB Code, or whom the Company assigns to the IB under Clause 6, and who is accepted as a client under the Client Agreement. It does not include the IB, its own accounts, or any account the IB owns, controls or manages.",
            "Lot: one standard lot. e.g. for XAUUSD, one Lot equals 100 troy ounces of gold.",
            "Partner Level: the Bronze, Silver or Gold level assigned to the IB under the Commission Schedule.",
            "Tracking Link and IB Code: the unique referral link and code the Company issues to the IB.",
            "USD: United States dollars.",
          ],
        },
      ],
    },
    {
      id: "interpretation",
      title: "4. Interpretation",
      blocks: [
        "4.1 Headings are for convenience only and do not affect how this Agreement is read.",
        "4.2 The singular includes the plural and the reverse. A “person” includes an individual, company, partnership or other body.",
        "4.3 Words such as “including” and “for example” introduce examples and do not limit the words before them.",
        "4.4 A reference to a law or regulation includes it as amended or replaced from time to time.",
      ],
    },
    {
      id: "appointment",
      title: "5. Appointment",
      blocks: [
        "5.1 The Company appoints the IB, on a non-exclusive basis, to introduce prospective clients to the Company. The IB accepts this appointment on the terms of this Agreement.",
        "5.2 The IB acts as an independent contractor. Nothing in this Agreement makes the IB an employee, agent, partner or legal representative of the Company. The IB has no authority to bind the Company or to make any promise on its behalf.",
        "5.3 The IB’s role is limited to introducing prospective clients. The Company alone decides whether to accept a person as a client, opens and runs client accounts, and provides all trading services under the Client Agreement.",
        "5.4 The Company may refuse any application, or close any Introduced Client’s account, at its discretion and without giving reasons. The Company is not liable to the IB for doing so.",
        "5.5 The Company remains free to market its own services and to appoint other introducing brokers or affiliates in any country.",
        "5.6 Introduced Clients are clients of the Company. All client data, including names, contact details and trading records, belongs to the Company. The IB gains no ownership or other right in that data.",
        "5.7 Sub-IB, multi-level or other referral structures are available only where the Company agrees them in a separate written addendum.",
      ],
    },
    {
      id: "attribution-of-introduced-clients",
      title: "6. Attribution of Introduced Clients",
      blocks: [
        "6.1 A client is attributed to the IB only if the client:",
        {
          list: [
            "(a) registers through the IB’s Tracking Link; or",
            "(b) enters the IB’s IB Code during registration.",
          ],
        },
        "6.2 Where a client was introduced by the IB but registered without the Tracking Link or IB Code, the IB may ask the Company in writing to assign that client. The IB must provide evidence of the introduction within 30 days of the client’s registration. The Company decides at its discretion and may ask for the client’s confirmation.",
        "6.3 A person who is already a client of the Company, or who registered before the Effective Date, is not an Introduced Client unless the Company agrees otherwise in writing.",
        "6.4 If two or more introducing brokers claim the same client, the Company will decide which of them the client is attributed to. Its decision is final.",
        "6.5 Introduced Clients who have not funded their account within 90 days of registration may be removed from the IB’s list of Introduced Clients.",
        "6.6 The Company may move an Introduced Client to another introducing broker, or to no introducing broker, where the client asks for this in writing or where this Agreement ends.",
      ],
    },
    {
      id: "ib-obligations",
      title: "7. IB obligations",
      blocks: [
        "7.1 The IB must at all times:",
        {
          list: [
            "(a) comply with all laws and regulations that apply to its activities, including marketing, financial promotion, data protection and anti-money laundering rules;",
            "(b) act honestly, in good faith and in a way that protects the Company’s reputation;",
            "(c) tell prospective clients clearly that it is an independent introducing broker and not the Company;",
            "(d) give prospective clients fair, balanced and accurate information, including the risk that trading leveraged products can lead to losses greater than the amount invested;",
            "(e) avoid any conflict of interest with the Company and tell the Company promptly if one arises;",
            "(f) cooperate with the Company’s know-your-client and anti-money laundering checks on the IB, and provide any document the Company reasonably asks for;",
            "(g) tell the Company promptly about any complaint, regulatory enquiry or legal claim connected with its IB activity; and",
            "(h) comply with the Company’s Brand and Compliance Guidelines for Introducing Brokers, as issued and updated from time to time.",
          ],
        },
        "7.2 The IB must not:",
        {
          list: [
            "(a) promote the Company in any country where the Company does not accept clients, or where such promotion is not allowed, including list of restricted countries, e.g. the United States;",
            "(b) promise or suggest guaranteed profits, risk-free trading or any particular trading result;",
            "(c) offer investment advice, portfolio management or signals in the Company’s name;",
            "(d) accept, hold or pay out money, securities or other property of any client or prospective client;",
            "(e) open accounts on behalf of clients, complete their applications for them, or use their logins, passwords or trading accounts;",
            "(f) trade on an Introduced Client’s account or instruct trades for them;",
            "(g) share Commission with, or pay any incentive to, an Introduced Client without the Company’s written consent;",
            "(h) send unsolicited messages (spam) or use automated or incentivised traffic, fake reviews or misleading claims;",
            "(i) advertise on adult, gambling, illegal or otherwise unsuitable websites or channels; or",
            "(j) act in any way that could expose the Company to regulatory action or liability.",
          ],
        },
        "7.3 The IB bears all of its own costs, including marketing, staff, travel and technology costs.",
      ],
    },
    {
      id: "marketing-and-brand-use",
      title: "8. Marketing and brand use",
      blocks: [
        "8.1 The Company grants the IB a limited, non-exclusive, non-transferable right to use the Company’s name, logo and approved marketing materials, only to promote the Company under this Agreement.",
        "8.2 The IB must obtain the Company’s written approval before publishing any advertisement, website, social media page, video or other material that mentions the Company.",
        "8.3 The IB must not change the Company’s approved materials, logos or wording without written approval.",
        "8.4 Without the Company’s written consent, the IB must not:",
        {
          list: [
            "(a) register any domain name, social media account or business name that contains “Elite FX Capital” or anything confusingly similar;",
            "(b) bid on “Elite FX Capital” or similar terms as keywords in search or social media advertising; or",
            "(c) present itself as the Company or as its official channel.",
          ],
        },
        "8.5 The Company may ask the IB to change or remove any material or activity at any time. The IB must do so within 2 Business Days.",
        "8.6 The right to use the Company’s brand ends automatically when this Agreement ends.",
      ],
    },
    {
      id: "company-obligations",
      title: "9. Company obligations",
      blocks: [
        "9.1 The Company will:",
        {
          list: [
            "(a) give the IB access to the IB Portal, a Tracking Link and an IB Code;",
            "(b) make approved marketing materials available to the IB;",
            "(c) show in the IB Portal the IB’s Introduced Clients, their trading volume on Eligible Instruments and the Commission earned, to the extent data protection law allows;",
            "(d) pay Commission in line with Clause 10 and the Commission Schedule; and",
            "(e) give the IB reasonable support through its partner support team.",
          ],
        },
        "9.2 The Company is not required to give the IB any information about Introduced Clients beyond what is shown in the IB Portal.",
        "9.3 The Company may ask the IB for a report on its marketing activities and its compliance with this Agreement. The IB must provide it within 5 Business Days.",
      ],
    },
    {
      id: "commission",
      title: "10. Commission",
      blocks: [
        "10.1 The Company will pay the IB Commission for each Lot of an Eligible Instrument traded by its Active Introduced Clients in a Completed Trade. The rate depends on the IB’s Partner Level, as set out in the Commission Schedule.",
        "10.2 Commission is calculated on the closed volume of each Completed Trade, once per round turn. Part-Lots are paid proportionally. For example, a Completed Trade of 0.50 Lot earns half the rate per Lot.",
        "10.3 No Commission is payable on:",
        {
          list: [
            "(a) demo accounts;",
            "(b) the IB’s own accounts, or any account the IB owns, controls or manages, or that belongs to the IB’s close family or business associates;",
            "(c) trades closed within 2 minutes of opening;",
            "(d) trades the Company cancels or adjusts, including trades executed at an off-market price or because of a system error; or",
            "(e) trades connected with abuse or fraud under Clause 11.",
          ],
        },
        "10.4 Commission is calculated daily or weekly and credited to the IB Wallet in USD after the end of each trading day.",
        "10.5 The IB may withdraw Commission once the IB Wallet balance reaches at least USD 50. Withdrawals are paid to a payment method in the IB’s own verified name or transferred to the IB’s trading account with the Company. The Company aims to process withdrawal requests within 3 Business Days.",
        "10.6   Commission can only be withdrawn after the IB has passed the Company’s identity and due",
        "10.7   diligence checks. Until then, Commission may be credited to the IB Wallet but held there. 10.8",
        "10.9   The IB is responsible for all taxes on its Commission. The Company will not gross up Commission for any tax or withholding. 10.10",
        "10.11  If the IB disagrees with any Commission amount, it must notify the Company in writing within 5 days of the amount being credited. After that period, the amount is final. The Company may change the Commission Schedule, an IB’s Partner Level or the Eligible Instruments by giving at least 14 days’ notice in the IB Portal or by email. Where a change is needed to comply with the law or to stop abuse, it may take effect immediately. The Company may agree individual commission terms with an IB. These terms are binding only when confirmed in writing by the Company. Payment of Commission in one period does not guarantee Commission in any later period.",
      ],
    },
    {
      id: "withholding-abuse-and-clawback",
      title: "11. Withholding, abuse and clawback",
      blocks: [
        "11.1 The Company may withhold, delay, reduce or cancel Commission, in whole or in part, where it reasonably believes that:",
        {
          list: [
            "(a) the IB or an Introduced Client has breached this Agreement, the Client Agreement or any law;",
            "(b) trading was carried out mainly to generate Commission rather than for genuine trading purposes, including wash trades, churning, or opening and closing positions with no real market exposure;",
            "(c) accounts are being used for hedging against each other, latency arbitrage, bonus abuse or any other abusive strategy;",
            "(d) Introduced Client accounts are fake or duplicated, share the same IP address, device or payment details without good reason, or come from automated, incentivised or fraudulent traffic;",
            "(e) deposits linked to an Introduced Client are subject to chargebacks, refunds or reversals; or",
            "(f) paying the Commission could breach anti-money laundering rules or any other law.",
          ],
        },
        "11.2 Where the Company suspects any of the above, it may hold the relevant Commission for up to 180 days while it investigates. It will tell the IB that an investigation is taking place, unless the law prevents this.",
        "11.3 If the investigation confirms the abuse, the Company may cancel the Commission, recalculate it, and recover any Commission already paid. It may set off any amount the IB owes against future Commission or against any balance the IB holds with the Company.",
        "11.4 The Company may also suspend the IB Portal or end this Agreement immediately under Clause 16.",
        "11.5 Nothing in this Clause limits any other right the Company has under this Agreement or the law.",
      ],
    },
    {
      id: "inactivity-and-minimum-performance",
      title: "12. Inactivity and minimum performance",
      blocks: [
        "12.1 If the IB does not have at least 3 Active Introduced Clients within 90 days of the Effective Date, the Company may move the IB to a lower Partner Level or end this Agreement under Clause 16.",
        "12.2 If no new Introduced Client registers through the IB and no Commission is earned for 6 consecutive months, the Company may treat the IB account as inactive. The Company will notify the IB by email before closing it.",
        "12.3 If an inactive IB account is closed, any Commission balance of USD 50 or more will be paid to the IB, subject to Clauses 10 and 11. Smaller balances will be transferred to the IB’s trading account with the Company, if one exists.",
      ],
    },
    {
      id: "confidentiality-and-data-protection",
      title: "13. Confidentiality and data protection",
      blocks: [
        "13.1 Each Party will keep confidential the terms of this Agreement and any non-public information it receives from the other Party, including business, technical, financial and client information. This duty continues after this Agreement ends.",
        "13.2 A Party may disclose confidential information only:",
        {
          list: [
            "(a) with the other Party’s written consent;",
            "(b) where required by law, a court or a regulator; or",
            "(c) to its own professional advisers, who must keep it confidential.",
          ],
        },
        "13.3 Confidential information does not include information that is already public, other than through a breach of this Agreement.",
        "13.4 Any client data the IB receives may be used only to perform this Agreement. The IB must protect that data in line with all applicable data protection laws, must not sell or share it, and must delete it when this Agreement ends or when the Company asks.",
      ],
    },
    {
      id: "liability-and-indemnity",
      title: "14. Liability and indemnity",
      blocks: [
        "14.1 The Company is not liable to the IB for:",
        {
          list: [
            "(a) any indirect or consequential loss, or any loss of profit, business, goodwill or data;",
            "(b) any loss arising from the IB’s dealings with Introduced Clients or third parties; or",
            "(c) any interruption, error or delay in the IB Portal, trading platforms or payment systems, unless caused by the Company’s gross negligence, fraud or wilful default.",
          ],
        },
        "14.2 The Company’s total liability to the IB under this Agreement in any 12-month period is limited to the Commission paid or payable to the IB in that period.",
        "14.3 The IB will indemnify the Company, its group companies and their directors, officers and staff against all losses, claims, fines, penalties, costs and expenses (including reasonable legal fees) arising from:",
        {
          list: [
            "(a) any breach of this Agreement by the IB or anyone acting for it;",
            "(b) any act or omission of the IB in dealing with Introduced Clients or prospective clients; or",
            "(c) any claim by an Introduced Client or third party connected with the IB’s activities.",
          ],
        },
        "14.4 The IB has no claim against any Introduced Client for Commission. Commission is payable only by the Company.",
      ],
    },
    {
      id: "force-majeure",
      title: "15. Force majeure",
      blocks: [
        "15.1 Neither Party is liable for any failure or delay in performing this Agreement caused by events beyond its reasonable control. These include natural disasters, war, civil unrest, government action, power or internet failures, and failures of banks, liquidity providers or payment providers.",
        "15.2 The affected Party must tell the other Party as soon as reasonably possible and take reasonable steps to limit the effect of the event.",
      ],
    },
    {
      id: "term-and-termination",
      title: "16. Term and termination",
      blocks: [
        "16.1 This Agreement starts on the Effective Date and continues until either Party ends it.",
        "16.2 Either Party may end this Agreement for any reason by giving the other at least 7 days’ written notice by email.",
        "16.3 The Company may end this Agreement immediately by written notice if:",
        {
          list: [
            "(a) the IB breaches this Agreement in a material way, or repeats a breach after being warned;",
            "(b) the Company reasonably suspects fraud, abuse or dishonest conduct by the IB or anyone acting for it;",
            "(c) any information or statement the IB has given the Company is false or misleading;",
            "(d) the IB becomes insolvent, enters liquidation or a similar process, or (if an individual) dies or loses legal capacity;",
            "(e) the IB fails the Company’s due diligence checks or does not provide documents the Company asks for; or",
            "(f) continuing the Agreement would breach any law or regulatory requirement, or a regulator asks the Company to end it.",
          ],
        },
        "16.4 When this Agreement ends:",
        {
          list: [
            "(a) the IB must immediately stop promoting the Company, stop using its name, logo and materials, and remove all such materials from its websites and channels;",
            "(b) the IB must return or delete all confidential information and client data;",
            "(c) Commission earned on Completed Trades closed before the end date will be paid under Clause 10, unless the Agreement was ended under Clause 16.3 or Clause 11 applies; and",
            "(d) no Commission is payable on trades closed after the end date.",
          ],
        },
        "16.5 Clauses 5.6, 11, 13, 14, 16.4 and 18 continue to apply after this Agreement ends.",
      ],
    },
    {
      id: "changes-to-this-agreement",
      title: "17. Changes to this Agreement",
      blocks: [
        "17.1 The Company may change this Agreement by publishing an updated version on the Website or in the IB Portal and notifying the IB by email.",
        "17.2 Changes take effect 14 days after notice. Where a change is required by law or a regulator, it may take effect sooner.",
        "17.3 If the IB does not accept a change, it may end this Agreement under Clause 16.2 before the change takes effect. Continuing to act as an IB after that date means the IB accepts the change.",
      ],
    },
    {
      id: "general",
      title: "18. General",
      blocks: [
        "18.1 Entire agreement. This Agreement, its Schedules and any written addendum are the entire agreement between the Parties about the IB programme. They replace any earlier discussion or understanding on the same subject.",
        "18.2 Assignment. The IB may not transfer this Agreement or any right under it without the Company’s written consent. The Company may transfer it to another company in its group or to a successor business.",
        "18.3 Waiver. A delay or failure by either Party to use a right is not a waiver of that right.",
        "18.4 Severability. If any part of this Agreement is found invalid or unenforceable, the rest remains in force.",
        "18.5 Language. This Agreement is written in English. If it is translated, the English version prevails.",
        "18.6 Notices. Notices to the IB will be sent to the email address in its IB account or shown in the IB Portal. Notices to the Company must be sent to support@elitecapital.global",
        "18.7 Governing law. This Agreement is governed by the laws of Saint Lucia. The courts of Saint Lucia have exclusive jurisdiction over any dispute arising from it.",
      ],
    },
    {
      id: "contact",
      title: "19. Contact",
      blocks: [
        "For questions about this Agreement or the IB programme, contact the Company at support@elitecapital.global or through the IB Portal.",
      ],
    },
    {
      id: "schedule-1-commission-schedule",
      title: "Schedule 1 – Commission Schedule",
      blocks: [
        "The Company pays Commission on e.g. XAUUSD and other trading instruments at a fixed rate per Lot, set by the IB’s Partner Level.",
        {
          table: {
            head: ["Partner Level", "Commission per 1.00 Lot of XAUUSD (Completed Trade)", "How to qualify"],
            rows: [
              ["Bronze", "USD 7", "Starting level for newly approved IBs"],
              ["Silver", "USD 10", "1 Lots of XAUUSD"],
              ["Gold", "USD 15", "1 Lots of XAUUSD"],
            ],
          },
        },
        "Terms of the plans",
        {
          ordered: true,
          list: [
            "Eligible Instrument: XAUUSD and other trading instruments. Other instruments may be added by the Company in writing.",
            "Eligible accounts: live Standard, ECN and Pro accounts",
            "Calculation: one payment per Completed Trade, on closed volume. Part-Lots are paid proportionally. The exclusions in Clause 10.3 apply, including trades closed within 2 minutes.",
            "Level review: the Company reviews each IB’s Partner Level monthly, based on the previous calendar month. An upgrade applies from the first day of the following month. A downgrade applies only after 3 consecutive months below the threshold, and the Company will notify the IB first.",
            "Individual terms: the Company may assign a higher Partner Level, or agree a different rate, by written confirmation.",
            "Payment: credited daily or weekly to the IB Wallet in USD; minimum withdrawal USD 50 (Clause 10).",
          ],
        },
        "Worked example",
        "In one trading day, an IB’s Introduced Clients close the following XAUUSD trades:",
        {
          list: [
            "Client A closes 0.50 Lot.",
            "Client B closes 2.00 Lots.",
            "Client C closes 1.00 Lot one minute after opening it. This trade earns no Commission under Clause 10.3(c).",
          ],
        },
        "Eligible volume is 2.50 Lots. The Commission credited for that day is:",
        {
          table: {
            head: ["Partner Level", "Calculation", "Commission"],
            rows: [
              ["Bronze", "2.50 × USD 7", "USD 17.50"],
              ["Silver", "2.50 × USD 10", "USD 25.00"],
              ["Gold", "2.50 × USD 15", "USD 37.50"],
            ],
          },
        },
      ],
    },
    {
      id: "schedule-2-ib-application-information",
      title: "Schedule 2 – IB Application Information",
      blocks: [
        "Applicants provide the following through the “Become a Partner” form on the Website or in the client portal. The Company uses it to assess the application and set the starting Partner Level.",
        "A. Applicant details",
        {
          list: [
            "Applying as an individual or a company",
            "Full name, or registered company name and registration number",
            "Country of residence or incorporation",
            "Email address and phone number",
            "For companies: names of directors and owners of 25% or more",
          ],
        },
        "B. Business information",
        {
          list: [
            "Estimated net deposits the applicant expects to introduce over the next 6 months (USD)",
            "Expected number of new clients in the first 3 months",
            "Target countries",
            "Whether the applicant will promote the Company through digital advertising or social media (yes or no)",
            "Links to the applicant’s social media profiles and online channels, such as Instagram, Telegram, YouTube or a website",
            "Previous IB experience, including other brokers the applicant has worked with",
            "Whether the applicant offers trading education, signals or account management (Clause 7.2(c) applies)",
          ],
        },
        "C. Documents",
        {
          list: [
            "Proof of identity",
            "Proof of address dated within the last 6 months",
            "For companies: certificate of incorporation, register of directors and shareholders, and identity documents for directors and owners of 25% or more",
          ],
        },
        "D. Declarations",
        "By submitting the application, the applicant confirms that:",
        {
          list: [
            "the information provided is true and complete;",
            "it has read and accepts this Agreement and the Brand and Compliance Guidelines for Introducing Brokers; and",
            "it consents to the Company carrying out identity, due diligence and anti-money laundering checks.",
          ],
        },
      ],
    },
  ],
};
