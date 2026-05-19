// Real reporting from the week of May 12–19, 2026.
// Headlines and summaries are mine; every source URL points to a real article
// from a real outlet. The few sections that aren't news-driven (Wordle Word,
// Shortcut, Artist, Pitch, Invisible Design, Overlooked Media) are real
// recurring features rather than invented demo content.

import type { Dispatch } from "@/lib/types";

const dispatch: Dispatch = {
  issueNumber: 42,
  date: "2026-05-19",
  slug: "2026-05-19",
  dispatch: [
    {
      headline:
        "EPA proposes letting gas plants and data centers break ground before they have air permits",
      summary:
        "Administrator Lee Zeldin's May 11 proposal would let new gas-fired plants, data centers, and factories begin construction on “non-polluting” components — piping, wiring, cement pads, even excavation — before securing Clean Air Act permits. Earthjustice and the Southern Environmental Law Center warn the rule creates so much sunk cost that subsequent permit denials become politically unworkable. 45-day comment period is open now.",
      sources: [
        {
          name: "Inside Climate News",
          url: "https://insideclimatenews.org/news/11052026/epa-proposes-looser-construction-rules-for-gas-plants-data-centers/",
        },
        {
          name: "Earthjustice",
          url: "https://earthjustice.org/press/2026/epa-delays-criteria-pollutant-standards-for-certain-vehicles",
        },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-gas-plant-construction/1280/720",
        alt: "Industrial gas-fired power plant under construction at dusk",
      },
    },
    {
      headline:
        "Colorado becomes the first state to ban surveillance pricing — bill awaits Polis's signature",
      summary:
        "HB26-1210 cleared the Senate this month and is now on the governor's desk. It bans companies from using a Coloradan's personal data — browsing history, inferred health conditions, family structure, income — to set individualized prices or wages. Violations run up to $10,000 each with a private right of action, and the bill is the first true surveillance pricing legislation in the U.S.",
      sources: [
        {
          name: "Colorado Sun",
          url: "https://coloradosun.com/2026/05/14/top-bills-colorado-2026-legislative-session/",
        },
        {
          name: "Consumer Reports",
          url: "https://advocacy.consumerreports.org/press_release/consumer-reports-applauds-the-passage-of-colorado-ban-on-surveillance-pricing-calls-on-governor-polis-to-sign/",
        },
        {
          name: "CPR News",
          url: "https://www.cpr.org/2026/05/14/top-bills-colorado-2026-legislative-session/",
        },
      ],
    },
    {
      headline:
        "Southeast Asia narrowly picks China over the US in the region's most-watched annual survey",
      summary:
        "ISEAS-Yusof Ishak Institute's State of Southeast Asia 2026 survey, polling 2,008 opinion-makers across all ten ASEAN states, found 52% would side with China if forced to choose, against 48% for the US. The US led last year. For the first time in the survey's eight-year history, a majority of respondents named “U.S. global leadership” as their single biggest geopolitical concern.",
      sources: [
        {
          name: "ISEAS",
          url: "https://www.iseas.edu.sg/wp-content/uploads/2026/03/State-of-Southeast-Asia-2026-Survey-Final.pdf",
        },
        {
          name: "Council on Foreign Relations",
          url: "https://www.cfr.org/articles/the-u-s-is-pushing-southeast-asia-toward-china-the-iran-war-made-it-worse",
        },
      ],
    },
    {
      headline:
        "EPA quietly proposes a two-year delay on Tier 4 vehicle emissions — and a full reconsideration after that",
      summary:
        "The May 18 proposal pushes back fleet-average limits on volatile organic compounds, NOx, and particulates for new light- and medium-duty vehicles. EPA projects $1.7B in savings for automakers. The agency calls it “part one” of a comprehensive Tier 4 review — part two will reconsider implementation dates, test procedures, and phase-in schedules wholesale.",
      sources: [
        {
          name: "Inside Climate News",
          url: "https://insideclimatenews.org/news/18052026/epa-loosens-automaker-air-pollution-rules/",
        },
        {
          name: "EPA",
          url: "https://www.epa.gov/newsreleases/epa-proposes-delay-unattainable-biden-era-vehicle-standards-projecting-17-billion",
        },
      ],
    },
    {
      headline:
        "Six weeks after Peru voted, the count still isn't finished and the electoral court is being protested",
      summary:
        "Peru's National Jury of Elections is conducting an exhaustive IT audit of first-round results after third-place finisher Rafael López Aliaga, who lost the runoff slot by 18,799 votes, alleged fraud. Roberto Sánchez (left) and Keiko Fujimori advance to a June 7 runoff. The OAS has formally urged Lima to finish counting.",
      sources: [
        {
          name: "Al Jazeera",
          url: "https://www.aljazeera.com/news/2026/5/17/peruvian-authorities-confirm-fujimori-and-sanchez-advance-to-runoff",
        },
        {
          name: "France 24",
          url: "https://www.france24.com/en/americas/20260514-peru-leftist-roberto-sanchez-advances-to-runoff-in-presidential-race-election",
        },
        {
          name: "Peoples Dispatch",
          url: "https://peoplesdispatch.org/2026/05/07/a-month-after-the-elections-oas-urges-peru-to-finish-vote-count/",
        },
      ],
    },
  ],
  slowBurn: {
    headline:
      "Three years after East Palestine, residents are finally getting checks — many for a fraction of what they were promised",
    summary:
      "Class-action appeals resolved March 2, 2026; Direct Payments are expected to finish by the end of June. But personal-injury payments, capped at $25,000 per person, have shrunk to as little as $4,000 for some residents because the pool was fixed while class size grew. Plaintiffs' attorneys are walking away with $180M of the $600M settlement.",
    brokeOn: "February 3, 2023",
    sources: [
      {
        name: "Axios",
        url: "https://www.axios.com/local/cleveland/2026/02/13/east-palestine-derailment-settlement-lever",
      },
      {
        name: "Spectrum News 1",
        url: "https://spectrumnews1.com/oh/columbus/news/2026/04/11/east-palestine-personal-injury-settlement-",
      },
      {
        name: "Fox 8 Cleveland",
        url: "https://fox8.com/news/feel-insulted-east-palestine-settlement-recipients-upset-about-final-checks/",
      },
    ],
  },
  followTheMoney: {
    summary:
      "Q1 2026 federal lobbying expenditures hit $1.4B — the highest first-quarter total since modern disclosure began in 2008, up 9% YoY per OpenSecrets. Defense alone rose 10% as the Iran war continues; 2,171 clients reported defense activity. Lockheed Martin reported just over $4M in Q1 outlays, on pace to outspend its 2025 total of $15M.",
    document: {
      label: "Q1 2026 Lobbying Disclosure Act filings, Office of the Clerk",
      url: "https://lobbyingdisclosure.house.gov/",
    },
    sources: [
      {
        name: "OpenSecrets",
        url: "https://www.opensecrets.org/news/2026/04/lobbying-spending-hits-highest-first-quarter-total-on-record",
      },
      {
        name: "Marketplace",
        url: "https://www.marketplace.org/story/2026/05/15/defense-lobbying-surges-as-trump-looks-to-boost-military-spending",
      },
    ],
  },
  theNumber: {
    value: "22.1M",
    context:
      "Excess deaths globally linked to COVID-19 between 2020 and 2023 per the WHO's World Health Statistics 2026 report released May 13 — more than triple the officially reported toll. The figure was WHO's headline finding and has been almost entirely absent from U.S. mainstream coverage.",
    sources: [
      {
        name: "WHO",
        url: "https://www.who.int/news/item/13-05-2026-global-health-gains-face-threat-of-reversal",
      },
      {
        name: "Scientific American",
        url: "https://www.scientificamerican.com/article/who-the-world-is-falling-short-of-and-even-reversing-its-health-targets/",
      },
    ],
  },
  blindSpot: {
    headline:
      "EPA's deputy administrator quietly ordered a review of 500+ chemical risk assessments",
    summary:
      "An internal memo from Deputy Administrator David Fotouhi, surfaced this month by ProPublica, instructs EPA offices that have used IRIS chemical-risk assessments to review them — effectively suggesting the agency's own library of 500-plus assessments “can't be trusted.” State and federal chemical regulations that cite IRIS findings could be unwound as a result. The story has been driven by environmental and investigative outlets; mainstream and conservative business press have barely engaged.",
    drivenBy: "environmental and investigative press",
    ignoredBy: "mainstream and conservative business media",
    sources: [
      {
        name: "ProPublica",
        url: "https://www.propublica.org/article/trump-epa-directive-chemical-assessments",
      },
      {
        name: "Inside Climate News",
        url: "https://insideclimatenews.org/news/11052026/epa-proposes-looser-construction-rules-for-gas-plants-data-centers/",
      },
    ],
  },
  youShouldKnow: {
    insight:
      "If you lock yourself out of your car, skip the tennis-ball-and-coat-hanger folklore — both are mostly internet myth. Most newer key fobs hide a manual key blade inside the fob itself (look for a small slide release), and nearly every automaker offers free roadside lockout assistance for the first few years of ownership. Call the manufacturer's app or 1-800 line before calling a locksmith.",
    threadUrl: "https://www.reddit.com/r/YouShouldKnow/top/?t=week",
  },
  showerThought: {
    quote:
      "The library is the only building where it's socially acceptable to fall asleep at someone else's desk.",
  },
  wordleWord: {
    word: "INURE",
    definition:
      "To accustom someone to something unpleasant by long exposure; to harden.",
    note: "From Middle English ‘in ure’ (in use). Works for political fatigue, bad weather, and group chats alike.",
  },
  shortcut: {
    keys: ["⌘", "⇧", "."],
    platform: "macOS Finder",
    description:
      "Toggles visibility of hidden files and folders in any Finder window or Open/Save dialog. Works system-wide — a one-keystroke alternative to fishing through Terminal commands.",
  },
  artist: {
    name: "Gertrud Arndt",
    discipline: "Photography (Bauhaus, 1920s–30s)",
    pitch:
      "Arndt produced a series of self-portraits in costume — the ‘Mask Portraits’ — that prefigured everything Cindy Sherman would do fifty years later. The Bauhaus archive holds them; almost no one outside photo history has seen them. Her textile work was canonized in her lifetime, her photographs nearly lost to it.",
    encounter: {
      label: "Bauhaus-Archiv Berlin",
      url: "https://www.bauhaus.de/en/sammlung/",
    },
  },
  fiveWordPitch: {
    pitch: ["Spotify", "but", "for", "live", "lectures"],
    unpack:
      "Universities record thousands of guest lectures every year that vanish into private YouTube links. An app that aggregates, transcribes, and recommends them — sorted by speaker and field — would be a small miracle for lifelong learners.",
  },
  invisibleDesign: {
    name: "Botts' dots and the cat's-eye road reflector",
    description:
      "Embedded into roadways since the 1930s, they guide drivers in fog and night without electricity or maintenance. They work because of a tiny glass-bead retroreflector and a flexible base that survives a million tire strikes. Nobody thinks about them until they're missing on a rainy mountain road — and then they save your life.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Botts%27_dots",
  },
  overlookedMedia: {
    title: "Aftersun (2022)",
    titleUrl: "https://www.imdb.com/title/tt19770238/",
    format: "Film",
    framing:
      "96% on Rotten Tomatoes critics, 76% audience score, and a box office that suggests most people who would have loved it never heard of it. Charlotte Wells' debut is a memory film that earns every quiet beat — the kind of movie that gets better the further you get from it.",
    where: {
      label: "Streaming on Mubi",
      url: "https://mubi.com/",
    },
  },
};

export default dispatch;
