// Demo content. Illustrative — not real news reports.

import type { Dispatch } from "@/lib/types";

const dispatch: Dispatch = {
  issueNumber: 40,
  date: "2026-05-05",
  slug: "2026-05-05",
  isIllustrative: true,
  dispatch: [
    {
      headline: "Greenland's local government quietly tightens rare-earth mining permits",
      summary:
        "Nuuk added a community-consent requirement that effectively gives Inuit settlements veto power over exploration leases. Two Australian firms have already withdrawn applications.",
      sources: [
        { name: "Sermitsiaq" },
        { name: "Arctic Today" },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-greenland-rare-earth/1280/720",
        alt: "Greenland fjord with icebergs",
      },
    },
    {
      headline: "A second hospital in Memphis closes its labor and delivery unit",
      summary:
        "Methodist South will stop accepting deliveries in August. The closure leaves South Memphis with one OB unit serving a population larger than several US states.",
      sources: [
        { name: "Daily Memphian" },
        { name: "MLK50" },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-memphis-hospital/1280/720",
        alt: "Hospital corridor with fluorescent lights",
      },
    },
    {
      headline: "Japan's space agency finds anomalies in its lunar lander telemetry — six months late",
      summary:
        "JAXA released a quietly-worded report acknowledging the SLIM mission's altimeter has been producing values inconsistent with orbital tracking since January. The implications for future Artemis support missions are still unclear.",
      sources: [
        { name: "Nikkei Asia" },
        { name: "SpaceNews" },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-jaxa-slim/1280/720",
        alt: "Full moon against a black sky",
      },
    },
    {
      headline: "Croatia hits 100% renewables on the grid for 11 consecutive days",
      summary:
        "A combination of seasonal hydropower, wind, and unusually low industrial demand pushed HEP's grid mix over the line for almost two weeks. Engineers warn it's a quirk of the calendar, not a turning point.",
      sources: [
        { name: "Balkan Green Energy News" },
        { name: "Reuters" },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-croatia-grid/1280/720",
        alt: "Wind turbines along the Croatian coast",
      },
    },
    {
      headline: "Federal court orders the FTC to release its noncompete enforcement memos",
      summary:
        "A FOIA case in the Eastern District of Texas forced disclosure of internal guidance on the 2024 noncompete rule. The memos suggest enforcement was already being scaled back before the rule was struck down.",
      sources: [
        { name: "Law360" },
        { name: "American Prospect" },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-ftc-noncompete/1280/720",
        alt: "Stacks of legal documents on a desk",
      },
    },
  ],
  slowBurn: {
    headline: "The Maui wildfire investigation is still missing two key witnesses",
    summary:
      "Almost three years after the August 2023 Lahaina fire, two Hawaiian Electric line workers who were on duty the night of the ignition have neither testified publicly nor responded to subpoenas. The civil settlement closed without their statements.",
    brokeOn: "August 8, 2023",
    sources: [
      { name: "Honolulu Civil Beat" },
      { name: "AP" },
    ],
  },
  followTheMoney: {
    summary:
      "A FEC filing on Friday shows a previously unknown super PAC, 'Citizens for Sensible Energy,' raised $14M from two LLCs registered at the same Delaware address. The PAC's stated purpose is opposing state-level utility deregulation initiatives.",
    document: {
      label: "FEC Form 3X, Citizens for Sensible Energy, 2026-04-30",
      url: "https://www.fec.gov/data/",
    },
    sources: [
      { name: "Sludge" },
      { name: "American Prospect" },
    ],
  },
  theNumber: {
    value: "1 in 6",
    context:
      "U.S. teachers who reported being physically assaulted by a student in the 2024–25 school year, per a National Center for Education Statistics survey released Monday. The figure is the highest since the survey began in 1993.",
    sources: [
      { name: "AP" },
      { name: "Vermont Public" },
    ],
  },
  blindSpot: {
    headline: "Pentagon's domestic recruiting numbers are at a 30-year high",
    summary:
      "The DoD's Q2 2026 recruiting report shows enlistments exceeding targets across every service for the first time since 1997. Conservative outlets have covered the story heavily as a vindication of recent policy changes; progressive press has largely sat it out.",
    drivenBy: "right-leaning outlets",
    ignoredBy: "left-leaning outlets",
    sources: [
      { name: "Military.com" },
      { name: "Washington Examiner" },
      { name: "DoD press release" },
    ],
  },
  youShouldKnow: {
    insight:
      "When you book a hotel and the price drops after you've already paid, you can almost always rebook the lower rate and request a refund of the difference — most chains have written policies allowing it, but only if you ask.",
    threadUrl: "https://www.reddit.com/r/YouShouldKnow/",
  },
  showerThought: {
    quote:
      "Every adult is just a kid who got tired of waiting for someone to tell them what to do.",
  },
  wordleWord: {
    word: "SOOTH",
    definition: "Truth; reality. Archaic but still alive in 'soothsayer' and 'in sooth.'",
    note: "Not the same as 'soothe.' Try slipping it into a sentence and watch your friends Google it.",
  },
  shortcut: {
    keys: ["⌘", "⌃", "Space"],
    platform: "macOS (system-wide)",
    description:
      "Opens the system emoji and symbol picker in any text field. Faster than fishing for a unicode chart when you need an arrow or a math symbol.",
  },
  artist: {
    name: "James Hampton",
    discipline: "Outsider art (American, 1909–1964)",
    pitch:
      "A government janitor in DC who spent 14 years secretly building 'The Throne of the Third Heaven of the Nations' Millennium General Assembly' — a 180-piece tinfoil-and-furniture vision of paradise — in a rented garage. He died before anyone saw it. It's now in the Smithsonian, and most people still haven't heard of him.",
    encounter: {
      label: "Smithsonian American Art Museum",
      url: "https://americanart.si.edu/",
    },
  },
  fiveWordPitch: {
    pitch: ["Letterboxd", "for", "books", "you", "abandoned"],
    unpack:
      "A social reading log that only tracks books you started and didn't finish — and why. The data would be more honest than Goodreads and the recommendations would be wildly better.",
  },
  invisibleDesign: {
    name: "The detectable warning surface (truncated dome tile)",
    description:
      "Those bumpy yellow panels at every crosswalk and train platform edge. They were designed specifically for white canes and the soles of shoes — the precise dome height, spacing, and friction coefficient are all standardized so blind pedestrians can feel a curb edge through any shoe. Almost nobody who isn't blind has ever thought about them.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Tactile_paving",
  },
  overlookedMedia: {
    title: "Lateral with Tom Scott",
    titleUrl: "https://lateralcast.com/",
    format: "Podcast",
    framing:
      "Consistently ranked in the top 20 trivia podcasts worldwide, with audience reviews averaging 4.9 stars, but a fraction of the listenership of its production quality would suggest. Three comedians, three weird questions, no shouting.",
    where: {
      label: "lateralcast.com",
      url: "https://lateralcast.com/",
    },
  },
};

export default dispatch;
