export type Media = {
  src: string;
  video?: string;
  alt: string;
  shape: "phone" | "wide";
  w: number;
  h: number;
};

export type Entry = {
  id: string;
  title: string;
  body: string;
  media: Media;
  bg: string;
  ink: "light" | "dark";
};

export type Group = { title: string; entries: Entry[] };

export type Chapter = {
  id: "app" | "itra" | "admin";
  tab: string;
  title: string;
  intro: string;
  palette: "app" | "itra" | "admin";
  strip: { src: string; wide?: boolean }[];
  entries: Entry[];
  also?: { title: string; items: { name: string; line: string }[] };
  groups: Group[];
};

export type Figure = { value: string; label: string };

const phone = (src: string, alt: string, video?: string): Media => ({
  src: `/m/${src}.webp`,
  video: video ? `/m/${video}.mp4` : undefined,
  alt,
  shape: "phone",
  w: 720,
  h: 1564,
});

const wide = (src: string, alt: string, w: number, h: number): Media => ({
  src: `/m/${src}.webp`,
  alt,
  shape: "wide",
  w,
  h,
});

export const hero = {
  title: ["What TIST", "built in 2026"],
  line: "An app for creators, an AI that studies their Instagram, and the tools the team works with.",
};

export const figures: Figure[] = [];


export const chapters: Chapter[] = [
  {
    id: "app",
    tab: "Creator app",
    title: "The creator app",
    intro: "TIST 2.0 is the app where creators manage their work with TIST, on iPhone and Android.",
    palette: "app",
    strip: ["app-home", "app-payment-detail", "app-clutch-out", "app-invoice-tray", "app-notifications", "app-payments"].map((n) => ({ src: `/m/${n}.webp` })),
    entries: [
      {
        id: "campaigns",
        title: "Live campaigns in one place",
        body: "Creators see each live campaign in the app, with the brand, the deal, what's due and who to call. They check where a campaign stands without calling their manager.",
        media: phone("app-home", "TIST app home with stories and active campaigns"),
        bg: "#EDE4D3",
        ink: "dark",
      },
      {
        id: "payment-steps",
        title: "Eight steps for each payment",
        body: "Each payment shows all eight steps, from locked to GST paid, and the step it is on now. The screen answers the question \u201cwhen do I get paid?\u201d",
        media: phone("app-payment-detail", "A payment six of eight steps along"),
        bg: "#B9D7EE",
        ink: "dark",
      },
      {
        id: "clutch",
        title: "Earnings in a clutch",
        body: "The payments screen opens on a clutch that holds the creator's total deal value, payout and TIST fee. Creators pick its finish to make the screen their own.",
        media: phone("app-clutch-out", "The pass pulled out of the clutch with deal cost, payout and TIST fee"),
        bg: "#13294A",
        ink: "light",
      },
      {
        id: "invoices",
        title: "All invoices in one download",
        body: "Creators download their invoices for a month or financial year together, as PDFs or a spreadsheet. At tax time, they don't need to ask TIST for files one by one.",
        media: phone("app-invoice-tray", "Download invoices for a financial year as PDFs or a sheet"),
        bg: "#B67E23",
        ink: "light",
      },
      {
        id: "notifications",
        title: "Notifications that open the right page",
        body: "Creators get a notification when a campaign or payment changes, and a tap opens that campaign or payment. Notifications follow the account, so a shared phone never shows another creator's updates.",
        media: phone("app-notifications", "Campaign and payment updates in notifications"),
        bg: "#3A674B",
        ink: "light",
      },
    ],
    groups: [],
  },
  {
    id: "itra",
    tab: "ITRA",
    title: "ITRA",
    intro: "ITRA is part of the TIST app. It studies a creator's reels and tells them what works and what to post next.",
    palette: "itra",
    strip: ["itra-home", "itra-insights", "itra-strategies", "itra-deck", "itra-idea"].map((n) => ({ src: `/m/${n}.webp` })),
    entries: [
      {
        id: "insights",
        title: "What works in a creator's reels",
        body: "ITRA watches a creator's recent reels next to their real numbers. It writes up what holds viewers and what loses them, with the creator's own reels as proof.",
        media: phone("itra-insights", "Inside your metrics, with the reels that drive rewatches"),
        bg: "#E4DAFA",
        ink: "dark",
      },
      {
        id: "strategies",
        title: "Six ideas for the next post",
        body: "From one insight, ITRA studies reels from similar creators and returns six post ideas, each with its proof. TIST turns this on creator by creator while it improves.",
        media: phone("itra-deck", "A deck of six post ideas", "itra-deck"),
        bg: "#3B2670",
        ink: "light",
      },
      {
        id: "proof",
        title: "Every idea shows its proof",
        body: "On each idea, a creator sees how its reference reel performed and which of their own reels it builds on.",
        media: phone("itra-idea", "One idea with the reference reel and its proof"),
        bg: "#F1ECFB",
        ink: "dark",
      },
    ],
    groups: [],
  },
  {
    id: "admin",
    tab: "Admin",
    title: "The admin dashboard",
    intro: "The TIST team uses it to run campaigns, clients, payments and creator support.",
    palette: "admin",
    strip: ["analytics", "analytics-analyses", "supports", "stories", "activity", "roles-lead", "analytics-cost"].map((n) => ({ src: `/m/admin-${n}.webp`, wide: true })),
    entries: [
      {
        id: "itra-overview",
        title: "How ITRA is growing",
        body: "The team sees signups, analyses, applications to TIST and where creators stop before connecting Instagram.",
        media: wide("admin-analytics", "ITRA analytics overview with where signups are now", 1800, 1125),
        bg: "#EEF4FA",
        ink: "dark",
      },
      {
        id: "analyses",
        title: "Every analysis, tracked",
        body: "Each insight and strategy shows whether it is ready, still waiting or couldn't run, and how long it took.",
        media: wide("admin-analytics-analyses", "Every insight with its status and time to ready", 1800, 1125),
        bg: "#DCEBF7",
        ink: "dark",
      },
      {
        id: "cost",
        title: "What ITRA costs to run",
        body: "AI spend by day and by provider, and the cost of each analysis a creator runs.",
        media: wide("admin-analytics-cost", "AI spend per day and per analysis", 1800, 1125),
        bg: "#0F2A44",
        ink: "light",
      },
      {
        id: "support",
        title: "One inbox for creator questions",
        body: "App messages land in one inbox, sorted by what needs a reply. Whoever replies sees templates, ratings and the creator's ITRA analysis beside the thread.",
        media: wide("admin-supports", "A creator thread in the support inbox", 1800, 1125),
        bg: "#F4F1EC",
        ink: "dark",
      },
      {
        id: "stories",
        title: "Stories in the creator app",
        body: "The team posts short video stories that creators see at the top of their home screen.",
        media: wide("admin-stories", "Live stories the team has posted", 1800, 1125),
        bg: "#6F1C34",
        ink: "light",
      },
      {
        id: "activity",
        title: "A record of every change",
        body: "The team can see who changed what across the dashboard, with the before and after of each change.",
        media: wide("admin-activity", "The activity feed with a change opened", 1800, 1125),
        bg: "#E9E4F2",
        ink: "dark",
      },
      {
        id: "roles",
        title: "Roles, area by area",
        body: "Each role sets what a person can view, add, edit, delete or approve in each part of the dashboard.",
        media: wide("admin-roles-lead", "Lead Admin permissions by area", 1800, 1125),
        bg: "#B9D7EE",
        ink: "dark",
      },
      {
        id: "trust",
        title: "Trust scores for new clients",
        body: "Each new client gets a score out of 100 from public records: registration, filings, GST, legal cases and payment record. The team sees the risk before signing, with a link to every source.",
        media: wide("tool-trust", "A client scored 74 out of 100", 900, 1318),
        bg: "#F4F7FB",
        ink: "dark",
      },
    ],
    also: {
      title: "Also in the dashboard",
      items: [
        { name: "Targets and teams", line: "Monthly targets for each person and team, with progress against them" },
        { name: "Bulk edit", line: "Moving many campaigns or payments to their next status at once" },
        { name: "Clients", line: "Every agency and brand, with billing details and logos" },
        { name: "Export", line: "Any list as a sheet or a PDF, with the page's filters" },
        { name: "Brand logos", line: "Found and added without anyone uploading them" },
      ],
    },
    groups: [
      {
        title: "Also built",
        entries: [
          {
            id: "hub",
            title: "Reviewing creator videos with brands",
            body: "The team uploads each creator's video edit, and AI scores six points like brand fit and script. Brands approve or request changes in their own view.",
            media: wide("tool-hub", "Sign in to TIST campaigns as the team or as a brand", 1200, 593),
            bg: "#0F2A44",
            ink: "light",
          },
          {
            id: "sites",
            title: "Brand sites and social kit",
            body: "TIST's design guidelines, the What's new page and the ITRA launch site are live. The marketing team has a social kit with every app screen as an image and a video.",
            media: phone("tool-kit", "The TIST social kit with app screens to download"),
            bg: "#EDE4D3",
            ink: "dark",
          },
        ],
      },
      {
        title: "In the works",
        entries: [
          {
            id: "data-access",
            title: "Hiding sensitive details",
            body: "The dashboard hides bank, PAN and address details. When a teammate asks and an admin approves, the record opens for 24 hours, with a log of who saw what.",
            media: wide("tool-data-access", "A creator's address hidden until an admin approves", 1100, 682),
            bg: "#E9E4F2",
            ink: "dark",
          },
          {
            id: "push",
            title: "Writing push notifications to creators",
            body: "The team picks who gets a push notification and when, sees how it will look on a phone and sends it after approval. Daily limits and quiet hours control how often and when creators get them.",
            media: wide("tool-push", "Push notifications with drafts waiting for approval", 1400, 799),
            bg: "#1A1036",
            ink: "light",
          },
        ],
      },
    ],
  },
];
