import type { Dispatch } from "@/lib/types";

const dispatch: Dispatch = {
  issueNumber: 45,
  date: "2026-06-02",
  slug: "2026-06-02",
  dispatch: [
    {
      headline:
        "Latvia's Government Just Fell — Brought Down by Ukrainian Drones, Not Russian Ones",
      summary:
        "On May 7, two suspected Ukrainian drones bound for Russia crossed into Latvia; one crashed at a fuel storage facility. A week later, Prime Minister Evika Silina resigned after her coalition partner pulled support and Defence Minister Andris Spruds was ousted. A NATO government just fell as a side effect of the Ukraine war.",
      sources: [
        {
          name: "Al Jazeera",
          url: "https://www.aljazeera.com/news/2026/5/14/latvian-prime-minister-resigns-after-drone-incident",
        },
        {
          name: "The Washington Post",
          url: "https://www.washingtonpost.com/world/2026/05/14/latvian-government-collapses-amid-dispute-over-breaches-by-ukrainian-drones/",
        },
      ],
      image: {
        src: "/dispatches/2026-06-02/lede.jpg",
        alt: "Latvian Prime Minister Evika Silina arrives for an EU Summit in Ayia Napa, Cyprus, on April 23, 2026, three weeks before her resignation.",
        credit: "Photo: Petros Karadjias / AP",
      },
    },
    {
      headline:
        "A Federal Appeals Court Just Killed the FCC's Broadband Anti-Discrimination Rule",
      summary:
        "On May 6, the Eighth Circuit vacated the FCC's 2023 digital discrimination rule, which had prohibited both intentional and disparate-impact discrimination in broadband access. The court held only intentional discrimination is authorized by statute. The federal anti-discrimination framework for unequal broadband service is gone until the FCC rewrites it.",
      sources: [
        {
          name: "Davis Wright Tremaine",
          url: "https://www.dwt.com/blogs/broadband-advisor/2026/05/court-vacates-fcc-digital-discrimination-rule",
        },
        {
          name: "Benton Institute for Broadband & Society",
          url: "https://www.benton.org/blog/eighth-circuit-vacates-fcc-digital-discrimination-rules",
        },
      ],
    },
    {
      headline:
        "EPA Proposes Letting Gas Plants and Data Centers Build Before Their Permits Clear",
      summary:
        "On May 11, EPA Administrator Lee Zeldin proposed redefining 'begin actual construction' so gas plants, data centers, and factories can start work on piping, wiring, concrete pads, and grading before securing air-emission permits. Environmental attorneys say once millions are sunk into a site, denying the permit becomes politically untenable. Public comment runs 45 days.",
      sources: [
        {
          name: "Inside Climate News",
          url: "https://insideclimatenews.org/news/11052026/epa-proposes-looser-construction-rules-for-gas-plants-data-centers/",
        },
        {
          name: "EPA",
          url: "https://www.epa.gov/newsreleases/epa-proposes-redefining-begin-actual-construction-remove-unnecessary-impediments",
        },
      ],
    },
    {
      headline:
        "Sudan: 19.5 Million Now Face Acute Hunger, 135,000 at Catastrophic Levels",
      summary:
        "A joint WFP/FAO/UNICEF release on May 15 placed nearly 19.5 million Sudanese — two of every five — at IPC Phase 3 or higher; 135,000 across 14 hotspots are at catastrophic Phase 5. Some 825,000 children under five are projected for severe acute malnutrition this year. Sudan's humanitarian plan is 20% funded.",
      sources: [
        {
          name: "World Food Programme",
          url: "https://www.wfp.org/news/joint-news-release-wfpfaounicef-risk-famine-persists-nearly-195-million-people-face-acute-food",
        },
        {
          name: "UNICEF",
          url: "https://www.unicef.org/sudan/press-releases/risk-famine-persists-nearly-195-million-people-face-acute-food-insecurity-sudan",
        },
      ],
    },
    {
      headline: "DRC: 69 Killed in Ituri as M23 Pulls Back from the Ruzizi Plain",
      summary:
        "Rebel fighters killed at least 69 people in northeastern DRC on May 10, the same week M23 began withdrawing from positions along the Ruzizi Plain in South Kivu. Peace talks may move to Switzerland, but the violence is shifting geography rather than ending — a quieter, deadlier phase of a war that rarely makes US wires.",
      sources: [
        {
          name: "Al Jazeera",
          url: "https://www.aljazeera.com/news/2026/5/10/rebel-fighters-kill-at-least-69-people-in-northeastern-dr-congo",
        },
        {
          name: "SOS Médias Burundi",
          url: "https://www.sosmediasburundi.org/en/2026/05/14/south-kivu-m23-rebels-leave-the-rusizi-plain-and-reposition-in-katogota/",
        },
      ],
    },
    {
      headline:
        "Global Executions Hit a 44-Year High — Iran Alone Killed 2,159 People",
      summary:
        "Amnesty International's May 18 report counted 2,707 executions across 17 countries in 2025 — a 78% rise from 2024 and the highest figure since 1981. Iran alone executed 2,159, more than double its prior year, tied to repression after the 2022 women's protests. China is excluded; the regime classifies its execution count as a state secret.",
      sources: [
        {
          name: "Amnesty International",
          url: "https://www.amnesty.org/en/latest/news/2026/05/executions-surge-highest-recorded-figure-44-years/",
        },
        {
          name: "NPR",
          url: "https://www.npr.org/2026/05/17/nx-s1-5824521/executions-amnesty-international-report",
        },
      ],
    },
  ],
  slowBurn: {
    headline: "Cuba Has Run Out of Oil — Five Months Into the U.S. Blockade",
    summary:
      "On May 13, Cuba's energy minister said the country has exhausted the diesel and fuel oil needed to run its power plants. Havana is enduring blackouts of up to 22 hours a day. Hospitals, schools, and government offices are closing; protests broke out May 14. The U.S. offered $100M tied to 'meaningful reforms.'",
    brokeOn:
      "January 2026, when the U.S. blockade halted oil shipments to Cuba",
    sources: [
      {
        name: "NPR",
        url: "https://www.npr.org/2026/05/19/nx-s1-5823693/cuba-is-out-of-oil-what-now",
      },
      {
        name: "CNBC",
        url: "https://www.cnbc.com/2026/05/14/cuba-oil-diesel-fuel-us-sanctions-blockade.html",
      },
      {
        name: "Bloomberg",
        url: "https://www.bloomberg.com/news/articles/2026-05-16/cuba-is-out-of-oil-can-the-regime-survive",
      },
    ],
  },
  followTheMoney: {
    summary:
      "On May 18, the DOJ settled Trump's $10B IRS lawsuit, creating a $1.776B 'Anti-Weaponization Fund' from the federal Judgment Fund. A separate addendum, quietly posted May 19, signed by acting AG Todd Blanche, 'FOREVER BARRED and PRECLUDED' the IRS from auditing or prosecuting Trump, his sons, family trusts, or affiliates on pre-settlement returns.",
    document: {
      label:
        "DOJ press release: 'Justice Department Announces Anti-Weaponization Fund', 2026-05-18 (settlement addendum filed 2026-05-19)",
      url: "https://www.justice.gov/opa/pr/justice-department-announces-anti-weaponization-fund",
    },
    sources: [
      {
        name: "NPR",
        url: "https://www.npr.org/2026/05/19/g-s1-122938/irs-trump-settlement-tax-returns-audit",
      },
      {
        name: "CNN",
        url: "https://www.cnn.com/2026/05/19/politics/irs-barred-investigating-trump-new-settlement-term",
      },
    ],
  },
  theNumber: {
    value: "~5M",
    context:
      "Americans off SNAP between January 2025 (42.8M) and February 2026 (37.8M) — an 11% drop, per USDA data released May 14. The cut happens quietly: expanded work requirements and verification rules disqualify people one missed deadline at a time.",
    sources: [
      {
        name: "Newsweek",
        url: "https://www.newsweek.com/snap-recipients-fall-by-660000-in-a-month-11954118",
      },
      {
        name: "Center on Budget and Policy Priorities",
        url: "https://www.cbpp.org/research/food-assistance/snap-tracker-people-are-losing-food-assistance-as-the-republican-megabill",
      },
    ],
  },
  blindSpot: {
    headline:
      "A Federal Operation Found Child Sexual Abuse Material Among Disney Cruise Crew",
    summary:
      "Between April 23 and 27, U.S. Customs and Border Protection boarded eight cruise ships and interviewed 28 crew members; 27 were confirmed for receiving, possessing, or distributing child sexual abuse material. At least 10 worked the Disney Magic. CBP cancelled their visas and deported them. Disney said it cooperated fully.",
    drivenBy: "right-leaning press and tabloid news outlets",
    ignoredBy:
      "ABC News (owned by Disney) and major mainstream broadcast networks",
    sources: [
      {
        name: "NBC News",
        url: "https://www.nbcnews.com/news/us-news/investigation-cruise-ship-workers-disney-engaged-child-pornography-rcna344648",
      },
      {
        name: "Variety",
        url: "https://variety.com/2026/biz/news/disney-cruise-ship-staffers-arrested-child-porn-1236740662/",
      },
    ],
  },
  wordleWord: {
    word: "DROSS",
    definition:
      "Waste matter; the worthless part of something. Also: the scum that forms on the surface of molten metal.",
    note: "From Old English drōs (dregs). Useful where 'filler' feels weak — 'most of his speech was dross.'",
  },
  shortcut: {
    keys: ["⌘", "Tab", "Q"],
    platform: "macOS (system-wide)",
    description:
      "While holding ⌘ in the app switcher (⌘+Tab), tap Q to quit the highlighted app without ever bringing it to focus. Most people end the cycle, switch in, then ⌘Q — saves a step every time.",
  },
  artist: {
    name: "Saul Leiter",
    discipline: "Color street photography (American, 1923–2013)",
    pitch:
      "Saul Leiter shot color street photos in 1950s New York while everyone else worked in black-and-white. He layered reflections, fog, and shop windows into compositions closer to abstract painting than reportage. The art world ignored him for fifty years; his 2006 monograph Early Color started the rediscovery. His work reads decades ahead.",
    encounter: {
      label: "Saul Leiter Foundation",
      url: "https://www.saulleiterfoundation.org/",
    },
  },
  fiveWordPitch: {
    pitch: ["Air", "permits", "filed", "near", "you"],
    unpack:
      "Push notifications for Clean Air Act preconstruction notices and zoning filings near your home. The EPA's 'begin actual construction' loophole gets harder when neighbors learn day one.",
  },
  invisibleDesign: {
    name: "The Plimsoll line",
    description:
      "The horizontal load-line painted on every cargo ship's hull, marking how heavily it can legally be loaded in fresh water, salt water, tropical seas, and winter conditions. Before Samuel Plimsoll's 1876 reform, 'coffin ships' were over-insured and overloaded; sailors drowned and owners cashed checks. One painted line, agreed internationally, ended the practice almost overnight.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Plimsoll_line",
  },
  overlookedMedia: {
    title: "Killer Joe (2011)",
    titleUrl: "https://www.imdb.com/title/tt1726669/",
    format: "Film",
    framing:
      "William Friedkin's late-career Southern noir — Matthew McConaughey as a Dallas cop-for-hire entangled with the trailer-park family that wants its matriarch dead for insurance money. The NC-17 rating killed its theatrical run; critics liked it but it never built a cult. Reads now as where McConaughey's renaissance actually started, a year before Magic Mike.",
  },
};

export default dispatch;
