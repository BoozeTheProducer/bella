export const PROJECT_NAME = "The Heroic Husky";

export const HERO_IMAGE = "/images/hero-bella.png";

export const HERO_IMAGE_MOBILE = "/images/hero-bella-mobile.png";

export const CONTRACT_ADDRESS =
  "98KqVYXFNeAC5SuvmC2PXcf6e5dXcqh4nJiGKiCmpump";

export const TICKER = "$BELLA";

export const LINKS = {
  pumpFun: `https://pump.fun/coin/${CONTRACT_ADDRESS}`,
  dexScreener: `https://dexscreener.com/solana/${CONTRACT_ADDRESS}`,
  solscan: `https://solscan.io/token/${CONTRACT_ADDRESS}`,
  twitter: "https://x.com/bellahuskydog",
  telegram: "https://t.me/bellatheheroichusky",
} as const;

export const FOOTAGE = {
  camera01: "/videos/bella-ring-footage.mp4",
  camera02: "/videos/bella-ring-footage-02.mp4",
  local: "/videos/bella-ring-footage.mp4",
  youtubeId: "",
} as const;

/** Tale of the Tape — background footage + title card overlay */
export const TALE_OF_THE_TAPE = {
  bearVideo: "/bear-bella-standoff.mp4",
  bellaVideo: "/bear-bella-standoff.mp4",
  /** Native standoff frame — keeps full-width video uncropped */
  videoAspectRatio: 1320 / 696,
} as const;

/** Fight Card broadcast footage — resolved from official ABC source pages */
export const FIGHT_CARD_FOOTAGE = {
  abcBear: {
    sourceUrls: [
      "https://abcnews.com/video/134566085/",
      "https://www-cdn.abcnews.com/GMA/News/dog-gets-charging-bear-young-boy/story?id=134548164",
      "https://www.goodmorningamerica.com/video/134566085",
      "https://abcnews.com/video/134569970/",
    ],
    network: "ABC News",
    headline: "Bear on Property",
  },
  abc7Bella: {
    sourceUrls: [
      "https://abc7.com/post/family-dog-gets-between-charging-bear-young-boy/19465072/",
      "https://ouramerica.abc7.com/post/family-dog-gets-between-charging-bear-young-boy/19465072/",
      "https://abcnews.com/video/134566085/",
      "https://www.goodmorningamerica.com/video/134566085",
    ],
    network: "ABC7",
    headline: "Husky Protects Boy",
  },
} as const;

export const HERO_FIGHT_STATS = [
  { label: "Weight", bear: "300 LBS", bella: "55 LBS" },
  { label: "Size / Height", bear: "6' 0\"", bella: "23\"" },
  { label: "Top Speed", bear: "35 MPH", bella: "31 MPH" },
  { label: "Instinct", bear: "PREDATOR", bella: "PROTECTOR" },
  { label: "Courage", bear: 2, bella: 5, stars: true },
  { label: "Heart", bear: 3, bella: 5, stars: true },
] as const;

export const NAV_LINKS = [
  { label: "The Standoff", href: "#fight-card" },
  { label: "Story", href: "#story" },
  { label: "Token", href: "#token" },
  { label: "Buy", href: "#buy" },
  { label: "Community", href: "#community" },
] as const;

export const STORY_MILESTONES = [
  {
    title: "Bear enters the driveway",
    description: "A black bear crosses a suburban driveway in Torrington, Connecticut.",
  },
  {
    title: "Bella protects the boy",
    description: "Without hesitation, Bella steps between the bear and six-year-old Colton.",
  },
  {
    title: "The footage reaches millions",
    description: "Ring camera video spreads worldwide — a true story becomes a global moment.",
  },
] as const;

export const WHY_CARDS = [
  {
    title: "Protect First",
    description:
      "When danger arrives, Bella doesn't calculate odds. She puts herself between the threat and who she loves.",
    number: "01",
  },
  {
    title: "Fear Nothing",
    description:
      "A charging black bear. Hundreds of pounds of force. One husky. Zero retreat.",
    number: "02",
  },
  {
    title: "Loyal Forever",
    description:
      "Not trained for combat. Not bred for aggression. Just pure, instinctive devotion to family.",
    number: "03",
  },
  {
    title: "Real Heroes Don't Hesitate",
    description:
      "In the seconds that mattered most, Bella acted. That's what heroes do — they move before fear has a chance.",
    number: "04",
  },
] as const;

export const TOKENOMICS_CARDS = [
  {
    image: "/1billion.png",
    objectPosition: "center top",
    title: "FIXED SUPPLY",
    value: "1 BILLION",
    lines: ["One fixed supply.", "No inflation."],
  },
  {
    image: "/zero-tax.png",
    objectPosition: "center top",
    title: "0% TAX",
    value: "ZERO FEES",
    lines: ["No buy tax.", "No sell tax."],
  },
  {
    image: "/LPburned.png",
    objectPosition: "center top",
    title: "LP BURNED",
    value: "PERMANENT",
    lines: ["Liquidity permanently locked."],
  },
  {
    image: "/contract-renounced.png",
    objectPosition: "center top",
    title: "CONTRACT RENOUNCED",
    value: "COMMUNITY OWNED",
    lines: ["Nobody controls the contract."],
  },
  {
    image: "/community-takeover.png",
    objectPosition: "center top",
    title: "COMMUNITY TAKEOVER",
    value: "THE PACK",
    lines: ["Built by the community.", "Powered by the people."],
  },
] as const;

export const JOIN_STORY_STEPS = [
  {
    id: "wallet",
    visual: "wallet",
    headline: "CREATE WALLET",
    subtitle: "Install Phantom or Solflare.",
    objectPosition: "center center",
  },
  {
    id: "sol",
    visual: "sol",
    headline: "LOAD SOL",
    subtitle: "Fund your wallet.",
    objectPosition: "center center",
  },
  {
    id: "pump",
    visual: "pump",
    headline: "FIND $BELLA",
    subtitle: "Open Pump.fun and search for BELLA.",
    objectPosition: "center center",
  },
  {
    id: "pack",
    visual: "image",
    image: "/images/hero-bella.png",
    headline: "BUY $BELLA",
    subtitle: "Confirm your purchase and join the pack.",
    objectPosition: "center 20%",
  },
] as const;

export const BUY_STEPS = [
  {
    step: "1",
    title: "Create Wallet",
    description: "Download Phantom or Solflare and set up your Solana wallet.",
  },
  {
    step: "2",
    title: "Fund with SOL",
    description: "Transfer SOL to your wallet to cover the swap and network fees.",
  },
  {
    step: "3",
    title: "Open Pump.fun",
    description: "Navigate to Pump.fun and search for $BELLA using the contract address.",
  },
  {
    step: "4",
    title: "Buy $BELLA",
    description: "Enter your amount, confirm the transaction, and join the pack.",
  },
] as const;

export const MATCHUP = {
  left: { name: "Black Bear", record: "Torrington, CT" },
  right: { name: "Bella", record: "The Heroic Husky" },
  stats: [
    { label: "Weight", bear: "400 lbs", bella: "45 lbs" },
    { label: "Top Speed", bear: "35 mph", bella: "28 mph" },
    { label: "Size", bear: "Large", bella: "Medium" },
    { label: "Instinct", bear: "Survive", bella: "Protect" },
    { label: "Mission", bear: "Territory", bella: "The boy" },
    { label: "Courage", bear: "Conditional", bella: "Absolute" },
    { label: "Heart", bear: "Wild", bella: "Unmatched" },
  ],
  winner: {
    name: "Bella",
    reason: "Protected the boy.",
  },
} as const;
