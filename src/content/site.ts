/**
 * Every string on the site. Nothing is hardcoded in JSX.
 *
 * Copy is written for this site. Where a section's *structure* is borrowed
 * (the four-up cost row, the fund-safety banner, the two-audience split, the
 * platform-range card, the split advantages panel), the wording is not — it is
 * rewritten in plain English rather than lifted. Lines marked `REVIEW:` make a
 * claim about the firm and need compliance sign-off before launch.
 *
 * The `ticker` list below is instrument metadata only — no prices. Live
 * prices come from Yahoo Finance at request time; see `src/lib/quotes.ts` and
 * `Ticker.tsx`.
 */

/** The FYNXT client portal: log-in, deposits and withdrawals all happen there. */
export const CLIENT_PORTAL = "https://clients.elitecapital.global";
/** The IB (partner) portal. TODO: real URL awaited from the client; until then the client portal, so the link is never dead. */
export const IB_PORTAL = CLIENT_PORTAL;

export const site = {
  name: "Elite fx Capital",
  tagline: "Forex & CFD Trading Platform",

  /** Regulatory. Not decorative — must stay above the fold. */
  riskDisclaimer:
    "CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.",

  cta: {
    /**
     * `short` is used in the nav below 640px, where the full label does not
     * fit alongside the logo and the menu button on a 320px screen. It is
     * real alternate copy, not a truncation — keep both saying the same
     * thing if you edit either.
     */
    primary: {
      label: "Open Live Account",
      short: "Open Account",
      href: "/signup",
    },
    secondary: { label: "Try Demo Account", href: "/signup" },
    /**
     * Log-in is the FYNXT portals' own (client instruction, 30 November 2026):
     * this site has no log-in page. The header shows these as one Log In menu.
     */
    login: {
      label: "Log In",
      links: [
        { label: "Client Login", desc: "Your trading accounts, deposits and withdrawals.", href: CLIENT_PORTAL },
        { label: "IB Login", desc: "For introducing brokers and partners.", href: IB_PORTAL },
      ],
    },
    /** Deposits are made in the client portal. */
    deposit: { label: "Deposit", href: CLIENT_PORTAL },
  },

  /** Footer brand paragraph. The link columns live in `footer.ts`. */
  footerBlurb:
    "Elite fx Capital provides online trading in forex, commodities, indices, metals and shares through MetaTrader 5 and our browser-based Web Portal.",
} as const;

/* -------------------------------------------------------------------------- */
/* Navigation                                                                  */
/* -------------------------------------------------------------------------- */

export type NavGroup = {
  title: string;
  items: { label: string; desc: string; href: string }[];
};

export type NavItem = {
  label: string;
  href?: string;
  groups?: NavGroup[];
};

// `nav` itself is defined after `accounts` (below), because its Accounts menu
// is built from the account tiers.

/* -------------------------------------------------------------------------- */
/* Hero                                                                        */
/* -------------------------------------------------------------------------- */

export const hero = {
  kicker: "Forex & CFD Trading",
  headline: ["Trade global markets with", "precision and trust"],
  lead: "Elite fx Capital gives you access to forex, commodities, indices, metals and shares with tight spreads, fast execution, and platforms built for every kind of trader.",
  /** Facts only — no ratings or counts we can't source. */
  trustRow: [
    "Segregated client funds",
    "Negative balance protection",
    "Multilingual support, 24/7",
  ],
};

/** Labels for the hero's live session globe, card and kicker pill. */
export const sessionsCopy = {
  title: "Trading sessions",
  live: "Live",
  closed: "Closed",
  opensIn: "Opens in",
  closesIn: "Closes in",
  endsIn: "ends in",
  overlap: "Overlap",
  weekend: "Weekend",
  closedPill: "Markets closed",
  reopens: "reopen",
  yourTime: "Your time",
};

/* -------------------------------------------------------------------------- */
/* Economic calendar                                                           */
/* -------------------------------------------------------------------------- */

export const calendar = {
  heading: "What's moving\nmarkets this week",
  lead: "Rate decisions, inflation prints and jobs data from the economies that drive FX, filtered to medium and high impact.",
  /** The home section links to the full calendar on its own page, `/news`. */
  seeAll: "See the full calendar",
  page: {
    label: "News",
    title: "Market news and economic calendar",
    lead: "This week's rate decisions, inflation prints and jobs data from the economies that drive FX, filtered to medium and high impact. Times are shown in your own time zone.",
    note: "Calendar data is provided for information only and may be delayed or change without notice. It is not investment advice.",
  },
  daysLabel: "Day",
  today: "Today",
  highOnly: "High impact only",
  high: "High",
  medium: "Med",
  next: "Next",
  cols: {
    time: "Time",
    currency: "Currency",
    impact: "Impact",
    event: "Event",
    forecast: "Forecast",
    previous: "Previous",
  },
  emptyDay: "No medium or high impact releases scheduled for this day.",
  unavailable: "This week's calendar is unavailable right now. Please check back shortly.",
  footnote: "Times shown in your local time zone",
};

/* -------------------------------------------------------------------------- */
/* Ticker                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * `symbol` is the Yahoo Finance ticker fetched for this row; `decimals` is
 * how the live price is formatted. Gold and silver are priced off the COMEX
 * futures contract (`GC=F` / `SI=F`) — Yahoo has no working `XAUUSD=X` /
 * `XAGUSD=X` spot symbol despite those looking like the obvious choice.
 */
export const ticker = [
  { pair: "EUR/USD", symbol: "EURUSD=X", decimals: 4 },
  { pair: "GBP/USD", symbol: "GBPUSD=X", decimals: 4 },
  { pair: "XAU/USD", symbol: "GC=F", decimals: 2 },
  { pair: "XAG/USD", symbol: "SI=F", decimals: 2 },
  { pair: "US30", symbol: "^DJI", decimals: 1 },
  { pair: "NAS100", symbol: "^NDX", decimals: 1 },
  { pair: "BTC/USD", symbol: "BTC-USD", decimals: 0 },
  { pair: "WTI Oil", symbol: "CL=F", decimals: 2 },
] as const;

/* -------------------------------------------------------------------------- */
/* Cost & execution row — the four things a switching trader checks first      */
/* -------------------------------------------------------------------------- */

/**
 * `icon` selects a glyph from the map in Edge.tsx. Adding an item without
 * adding its icon there renders the fallback, not a blank — but add both.
 */
export const edge = {
  items: [
    {
      icon: "spread" as const,
      title: "Spreads that stay tight",
      body: "Majors start at 0.0 pips on ECN and 1.0 pips on Standard.",
    },
    {
      icon: "cost" as const,
      title: "No cost hiding in the fill",
      body: "The spread is the price. No platform fee, no commission outside ECN.", // REVIEW
    },
    {
      icon: "execution" as const,
      title: "Fills you can plan around",
      body: "Orders go through at the price you clicked — no requotes, no rejections.", // REVIEW
    },
    {
      icon: "withdraw" as const,
      title: "Withdrawals without the wait",
      body: "Take your money out whenever you want it, and pay nothing to do it.", // REVIEW
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Our advantages — split panel                                                */
/* -------------------------------------------------------------------------- */

export const advantages = {
  heading: "Our advantages",
  lead: "A trading setup built around the people using it, not around the fine print.",
  items: [
    { title: "Fast execution", body: "Orders routed for low-latency fills, even when the market is moving." },
    { title: "Competitive spreads", body: "Pricing built to keep the running cost of trading down." },
    { title: "Flexible leverage", body: "Choose the trading power that suits your strategy, within the limits of your account type." },
    { title: "Easy transactions", body: "Funding and withdrawals that are quick, simple and free of charge." }, // REVIEW
    { title: "Support in your language", body: "Real people, 24/7, in the language you are most comfortable using." },
    { title: "Negative balance protection", body: "Your account cannot be pushed below zero. Losses stop at your balance." }, // REVIEW
  ],
};

/* -------------------------------------------------------------------------- */
/* Platforms — bento + the range card                                          */
/* -------------------------------------------------------------------------- */

export const platforms = {
  heading: "Trade your way,\non any device",
  lead: "Two terminals, one login, and the same account behind both.",
  items: [
    { title: "Mobile App", body: "The same account in your pocket, on iOS and Android.", image: "/mobile-app.png" },
    { title: "Web Portal", body: "Trade straight from your browser. Nothing to install, nothing to keep updated.", image: "/web-trader.png" },
    { title: "MetaTrader 5", body: "The full multi-asset terminal, with the charting and automation to match." },
    { title: "Copy Trading", body: "Follow a strategy you rate and mirror its trades on your own account." },
  ],
};

/* -------------------------------------------------------------------------- */
/* Markets — continuous loop                                                   */
/* -------------------------------------------------------------------------- */

export const markets = {
  heading: "One account,\nevery major market",
  lead: "Six asset classes, one login, one margin pool.",
  /**
   * `symbols` are a representative sample, not the full instrument list —
   * `count` still carries that claim. Each maps to a Yahoo Finance ticker;
   * live prices are fetched in `Markets.tsx` via `src/lib/quotes.ts`, the
   * same feed the header ticker uses.
   */
  items: [
    {
      name: "Forex",
      body: "Major, minor and exotic currency pairs.",
      count: "50+ pairs",
      symbols: [
        { label: "EUR/USD", symbol: "EURUSD=X", decimals: 4 },
        { label: "GBP/USD", symbol: "GBPUSD=X", decimals: 4 },
        { label: "USD/JPY", symbol: "JPY=X", decimals: 2 },
        { label: "AUD/USD", symbol: "AUDUSD=X", decimals: 4 },
      ],
    },
    {
      name: "Metals",
      body: "Gold, silver and other precious metals CFDs.",
      count: "Spot & futures",
      symbols: [
        { label: "Gold", symbol: "GC=F", decimals: 2 },
        { label: "Silver", symbol: "SI=F", decimals: 2 },
        { label: "Platinum", symbol: "PL=F", decimals: 2 },
        { label: "Palladium", symbol: "PA=F", decimals: 2 },
      ],
    },
    {
      name: "Indices",
      body: "Trade the world's leading stock indices.",
      count: "Global coverage",
      symbols: [
        { label: "US30", symbol: "^DJI", decimals: 1 },
        { label: "SPX500", symbol: "^GSPC", decimals: 1 },
        { label: "NAS100", symbol: "^NDX", decimals: 1 },
        { label: "GER40", symbol: "^GDAXI", decimals: 1 },
      ],
    },
    {
      name: "Shares",
      body: "CFDs on globally listed equities.",
      count: "Major exchanges",
      symbols: [
        { label: "Apple", symbol: "AAPL", decimals: 2 },
        { label: "Microsoft", symbol: "MSFT", decimals: 2 },
        { label: "Amazon", symbol: "AMZN", decimals: 2 },
        { label: "Tesla", symbol: "TSLA", decimals: 2 },
      ],
    },
    {
      name: "Commodities",
      body: "Energy and agricultural commodity CFDs.",
      count: "Energy & softs",
      symbols: [
        { label: "WTI Oil", symbol: "CL=F", decimals: 2 },
        { label: "Natural Gas", symbol: "NG=F", decimals: 3 },
        { label: "Coffee", symbol: "KC=F", decimals: 2 },
        { label: "Wheat", symbol: "ZW=F", decimals: 2 },
      ],
    },
    {
      name: "Crypto CFDs",
      body: "Trade price movements in major cryptocurrencies.",
      count: "24/7 market",
      symbols: [
        { label: "BTC/USD", symbol: "BTC-USD", decimals: 0 },
        { label: "ETH/USD", symbol: "ETH-USD", decimals: 2 },
        { label: "SOL/USD", symbol: "SOL-USD", decimals: 2 },
        { label: "XRP/USD", symbol: "XRP-USD", decimals: 4 },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Fund safety banner                                                          */
/* REVIEW: every line here is a claim about how client money is held.          */
/* -------------------------------------------------------------------------- */

export const fundSafety = {
  heading: "Your money stays\nwhere it belongs",
  lead: "Client funds sit in segregated accounts, kept apart from the money we run the business on. Negative balance protection means a bad session can never take you past zero.",
  points: [
    "Segregated client accounts",
    "Negative balance protection",
    "Encrypted end to end",
  ],
};

/* -------------------------------------------------------------------------- */
/* Account tiers                                                               */
/* -------------------------------------------------------------------------- */

export const accounts = {
  heading: "An account for\nevery trading style",
  lead: "Three tiers, one platform. Move between them as your volume changes.",
  /**
   * Standard's prices sit under `modes` so the account can be offered in more
   * than one denomination (it once had dollar and cent lots). Only Dollar is
   * offered now. Add a mode back here and `StandardTierCard.tsx` shows the
   * switch again, inside the one card rather than as a second tier.
   */
  standard: {
    name: "Standard",
    blurb: "For traders opening their first live position and Ideal for beginners starting with smaller volumes.",
    cta: "Open Standard Account",
    modes: {
      dollar: {
        label: "Dollar",
        deposit: "100", // REVIEW: minimum deposit to open — distinct from the $1,000 spread-promo threshold below
        spread: "0.0",
        commission: "None",
        features: [
          "0.0 spread on deposits up to $1,000",
          "Leverage up to 1:300",
          "Swap-free",
          "Negative balance protection",
          "Fast execution on every order",
          "Support 24/7",
        ],
      },
      // The Cent mode was removed on client instruction (6 November 2026). With
      // one mode left, `StandardTierCard` hides the Dollar/Cent switch.
    },
  },
  tiers: [
    {
      name: "ECN",
      blurb: "For high-volume and algorithmic traders who would rather pay commission than spread.",
      deposit: "1,000", // REVIEW: minimum deposit not specified — confirm actual figure
      spread: "0.0",
      commission: "Per lot",
      cta: "Open ECN Account",
      features: [
        "Tight, raw spreads from 0.0 pips",
        "Swap-free",
        "Commission-based pricing",
        "Market execution",
        "Zero-latency order routing",
        "Support 24/7",
      ],
    },
    {
      name: "Pro",
      blurb: "The ECN account, behind a larger deposit — for high-volume traders who want more headroom.",
      deposit: "20,000",
      spread: "0.0",
      commission: "Per lot",
      cta: "Open Pro Account",
      features: [
        "Tight, raw spreads from 0.0 pips",
        "Swap-free",
        "Commission-based pricing",
        "Market execution",
        "Zero-latency order routing",
        "Support 24/7",
      ],
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Navigation (defined here, after `accounts`, which the Accounts menu reads)  */
/* -------------------------------------------------------------------------- */

/** One Accounts-menu line per tier, from the same figures as the home-page cards. */
function accountNavItem(t: { name: string; deposit: string; spread: string; commission: string }) {
  const pricing = t.commission === "None" ? `${t.spread} spread, no commission` : "Raw spreads, per-lot commission";
  return { label: t.name, desc: `From $${t.deposit} · ${pricing}`, href: "/#accounts" };
}

/**
 * The top bar follows the client's fixed order (30 November 2026):
 * Accounts · Deposits & Withdrawals · Platforms · Trading · News · About Us.
 * Inside each dropdown, groups and links stay alphabetical (client
 * instruction, 2 November 2026). Keep new entries in order too.
 */
export const nav: NavItem[] = [
  {
    label: "Accounts",
    groups: [
      {
        title: "Account Types",
        items: [
          accountNavItem({ name: accounts.standard.name, ...accounts.standard.modes.dollar }),
          ...accounts.tiers.map(accountNavItem),
        ].sort((a, b) => a.label.localeCompare(b.label)),
      },
    ],
  },
  { label: "Deposits & Withdrawals", href: "/deposits-and-withdrawals" },
  {
    /**
     * Two terminals, not four. MT4 and Pro-Link were removed with the rest of
     * the lineup — if either comes back, it goes here and in `platforms`.
     */
    label: "Platforms",
    groups: [
      {
        title: "Tools & Programs",
        items: [
          { label: "Copy Trading", desc: "Follow a strategy you rate and mirror it on your own account.", href: "/#platforms" },
          { label: "Mobile Apps", desc: "The same account in your pocket, on iOS and Android.", href: "/#platforms" },
        ],
      },
      {
        title: "Trading Terminals",
        items: [
          { label: "MetaTrader 5", desc: "The full multi-asset terminal, with the tooling to match.", href: "/#platforms" },
          { label: "Web Portal", desc: "Trade in your browser. Nothing to download, nothing to update.", href: "/#platforms" },
        ],
      },
    ],
  },
  {
    label: "Trading",
    groups: [
      {
        title: "Equities & Digital",
        items: [
          { label: "Crypto CFDs", desc: "Speculate on Bitcoin, Ethereum and more, 24/7.", href: "/#markets" },
          { label: "Indices", desc: "Get exposure to the world's leading stock indices.", href: "/#markets" },
          { label: "Shares", desc: "CFDs on global equities from major exchanges.", href: "/#markets" },
        ],
      },
      {
        title: "FX & Commodities",
        items: [
          { label: "Commodities", desc: "Diversify with oil, gas and other soft commodities.", href: "/#markets" },
          { label: "Forex", desc: "Trade 50+ currency pairs with tight, competitive spreads.", href: "/#markets" },
          { label: "Metals", desc: "Gold, silver and precious metals with deep liquidity.", href: "/#markets" },
        ],
      },
    ],
  },
  { label: "News", href: "/news" },
  {
    label: "About Us",
    groups: [
      {
        title: "Company & Support",
        items: [
          { label: "About Us", desc: "Who we are and how we work.", href: "/about" },
          { label: "Compliance", desc: "Our AML approach, policies and complaints process.", href: "/compliance" },
          { label: "Contact Us", desc: "Reach our multilingual support team, 24/7.", href: "/contact" },
        ],
      },
      {
        title: "Why Elite fx Capital",
        items: [
          { label: "Competitive Spreads", desc: "Tight pricing across all markets.", href: "/#advantages" },
          { label: "Fast Execution", desc: "Orders routed for low-latency fills.", href: "/#advantages" },
          { label: "Flexible Leverage", desc: "Trading power that fits your strategy.", href: "/#advantages" },
          { label: "Negative Balance Protection", desc: "Your account can never be pushed below zero.", href: "/#fund-safety" },
        ],
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Two audiences, one page                                                     */
/* -------------------------------------------------------------------------- */

export const everyTrader = {
  heading: "There's a way in, whatever\nstage you're at",
  lead: "We would rather clear the obstacles than sell you a way around them.",
  cards: [
    {
      tone: "light" as const,
      title: "New to trading?",
      body: "Practise on a demo account with live market prices and none of the risk. Work through our guides at your own pace, and move to a live account whenever you feel ready.",
      cta: { label: "Start on a demo", href: "/signup" },
    },
    {
      tone: "dark" as const,
      title: "Been at this a while?",
      body: "Raw spreads, deeper liquidity and the advanced tooling you already know how to use, plus a named contact who picks up when you call.",
      cta: { label: "See the ECN account", href: "/signup" },
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Steps — a real ordered sequence, which is why it gets numbers               */
/* -------------------------------------------------------------------------- */

export const steps = {
  heading: "Open your account\nin three steps",
  items: [
    { title: "Register", body: "Create your account in minutes with a simple, secure sign-up process." },
    { title: "Fund", body: "Deposit using a range of fast, secure payment methods." },
    { title: "Trade", body: "Access global markets and start trading on your preferred platform." },
  ],
};

/* -------------------------------------------------------------------------- */
/* Support                                                                     */
/* -------------------------------------------------------------------------- */

export const support = {
  heading: "Real people, whenever\nthe market is open",
  lead: "Reach us by live chat or email, 24/7, in a wide range of languages. No ticket queue, no bot to argue with first.",
  cta: { label: "Talk to us", href: "/contact" },
};

/**
 * The three public inboxes. Email only — no phone number or street address
 * is published anywhere on the site, by instruction.
 *
 * `liveChatHref` falls back to the support inbox until a chat provider is
 * chosen; swap it for the widget's open action when one is.
 */
export const contact = {
  support: "support@elitecapital.global",
  info: "info@elitecapital.global",
  compliance: "compliance@elitecapital.global",
  liveChatHref: "mailto:support@elitecapital.global?subject=Live%20chat%20request",
  replyTime: "1 business day",
  /** Plain statement of incorporation. No regulator is named — the company is not licensed by one. */
  registration: "Elite fx Capital Ltd. is registered in Saint Lucia as an International Business Company.",
} as const;

/* -------------------------------------------------------------------------- */
/* FAQ                                                                         */
/* REVIEW: answers below make claims and need compliance sign-off.             */
/* -------------------------------------------------------------------------- */

export const faq = {
  heading: "Questions worth\nasking a broker",
  lead: "Can't find it? Our support team answers in your language, 24/7.",
  items: [
    {
      q: "What do I need to open a live account?",
      a: "A completed application, proof of identity and proof of address. Minimum deposits start at $100 on the Standard account. Verification requirements depend on the jurisdiction you apply from.", // REVIEW
    },
    {
      q: "Are my funds held separately from the firm's?",
      a: "Yes. Client money is held in segregated accounts, apart from the capital Elite fx Capital operates on, and every account carries negative balance protection.", // REVIEW
    },
    {
      q: "What does trading actually cost me?",
      a: "On Standard and Pro the cost is the spread — from 1.0 and 0.6 pips — with no commission. On ECN you pay a raw spread from 0.0 pips plus a commission per lot. There are no requotes and no platform fees.", // REVIEW
    },
    {
      q: "Which platforms can I trade on?",
      a: "MetaTrader 5 and our browser-based Web Portal, plus the iOS and Android apps. One account works across all of them, and Copy Trading sits on top.", // REVIEW
    },
    {
      q: "Can I lose more than I deposit?",
      a: "No. CFDs are leveraged, so losses can be large and fast, but negative balance protection applies to every Elite fx Capital account — your losses stop at your balance. Read the risk disclosure in full before you trade.", // REVIEW
      link: { label: "Read the Risk Disclosure Notice", href: "/legal/risk-disclosure" },
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Closing CTA                                                                 */
/* -------------------------------------------------------------------------- */

export const closing = {
  heading: "Start trading with\nElite fx Capital today",
  lead: "Open a live account, or practice risk-free on a demo first.",
};

