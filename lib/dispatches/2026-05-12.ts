// Demo content. Illustrative — not real news reports.

import type { Dispatch } from "@/lib/types";

const dispatch: Dispatch = {
  issueNumber: 41,
  date: "2026-05-12",
  slug: "2026-05-12",
  isIllustrative: true,
  dispatch: [
    {
      headline: "Argentina's central bank quietly resumes peso intervention after six-month hiatus",
      summary:
        "Reserves climbed and fell in the same week, a pattern traders say only makes sense if the BCRA is back in the market. The government denies it. The IMF program assumes it isn't happening.",
      sources: [
        { name: "Bloomberg Línea" },
        { name: "Ámbito Financiero" },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-argentina-peso/1280/720",
        alt: "Buenos Aires skyline with the obelisk in the foreground",
      },
    },
    {
      headline: "Idaho is running out of judges",
      summary:
        "Five rural counties now share a single rotating circuit judge, and arraignments are being pushed past statutory deadlines. The state bar warns of looming dismissals.",
      sources: [
        { name: "Idaho Statesman" },
        { name: "Mountain West News Bureau" },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-idaho-courts/1280/720",
        alt: "Empty wooden courtroom with American flag",
      },
    },
    {
      headline: "WHO drops its endorsement of two malaria vaccines without a press release",
      summary:
        "The change appeared as a footnote in the 2026 immunization guidance. Public health researchers say it reflects new efficacy-waning data from 18-month follow-ups in Burkina Faso and Ghana.",
      sources: [
        { name: "The Lancet" },
        { name: "Devex" },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-malaria-vaccine/1280/720",
        alt: "Healthcare worker preparing a vaccine in a clinic",
      },
    },
    {
      headline: "EU's new battery passport rules will quietly exclude two-thirds of imports",
      summary:
        "The technical schema published last week requires raw-material traceability that Korean and Chinese cell makers haven't built data pipelines for. Compliance deadline: February 2027.",
      sources: [
        { name: "Euractiv" },
        { name: "BloombergNEF" },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-eu-battery/1280/720",
        alt: "Stack of lithium-ion battery cells",
      },
    },
    {
      headline: "USDA flags soybean rust resistance failures across the Mississippi Delta",
      summary:
        "Two of the three commercial fungicide classes used to manage Asian soybean rust are showing rapid efficacy loss in field trials. Growers may face a 2026 harvest with effectively one chemistry left.",
      sources: [
        { name: "Agri-Pulse" },
        { name: "Delta Farm Press" },
      ],
      image: {
        src: "https://picsum.photos/seed/btf-soybean-rust/1280/720",
        alt: "Soybean field at golden hour",
      },
    },
  ],
  slowBurn: {
    headline: "What happened to the Surfside condo collapse rebuild?",
    summary:
      "Five years after the June 2021 Champlain Towers collapse, the memorial design is still in litigation and ground hasn't been broken. The families' coalition split last year over whether to sell the lot.",
    brokeOn: "June 24, 2021",
    sources: [
      { name: "Miami Herald" },
      { name: "WLRN" },
    ],
  },
  followTheMoney: {
    summary:
      "A new lobbying disclosure shows Anduril spent $3.2M in Q1 2026 on Congressional outreach — a fivefold increase year-over-year — concentrated on members of the House Armed Services subcommittee on tactical air and land forces.",
    document: {
      label: "Senate LDA filings, Anduril Industries, Q1 2026",
      url: "https://lda.senate.gov/system/public/",
    },
    sources: [
      { name: "Politico" },
      { name: "Sludge" },
    ],
  },
  theNumber: {
    value: "$8.40",
    context:
      "Median hourly wage of a U.S. home health aide adjusted for inflation, per a BLS report released Tuesday. The figure is the same in real terms as it was in 1998 — despite the workforce growing by 240% over the same period.",
    sources: [
      { name: "American Prospect" },
      { name: "Bloomberg" },
    ],
  },
  blindSpot: {
    headline: "Three states this month moved to restrict surveillance ad targeting of minors",
    summary:
      "Utah, Vermont, and New Mexico passed nearly identical bills last week. Progressive privacy outlets covered each one heavily; conservative tech press has not engaged with the trend, despite the bipartisan vote tallies in all three legislatures.",
    drivenBy: "progressive privacy press",
    ignoredBy: "conservative tech media",
    sources: [
      { name: "The Markup" },
      { name: "EFF" },
      { name: "Vermont Public" },
    ],
  },
  youShouldKnow: {
    insight:
      "If you're trying to remove a stripped screw, place a thick rubber band flat over the screw head before inserting the screwdriver. The rubber fills the stripped grooves and gives the bit enough purchase to back the screw out.",
    threadUrl: "https://www.reddit.com/r/YouShouldKnow/",
  },
  showerThought: {
    quote:
      "Your future self is the only person who has to live with every decision you've ever made and also wasn't consulted on any of them.",
  },
  wordleWord: {
    word: "GLEBE",
    definition: "A piece of land belonging to a parish church and providing income for its priest.",
    note: "Mostly British and historical, but still alive in real-estate deed language and rural toponyms.",
  },
  shortcut: {
    keys: ["Ctrl", "⇧", "T"],
    platform: "Chrome / Firefox / Edge",
    description:
      "Reopens the most recently closed tab — and keeps going through your tab history if you press it again.",
  },
  artist: {
    name: "Hilma af Klint",
    discipline: "Painting (Swedish, 1862–1944)",
    pitch:
      "She painted the first known purely abstract works in Western art — years before Kandinsky, Mondrian, or Malevich — and then stipulated they not be shown for 20 years after her death. The result: she was excluded from every history of abstraction until the 2010s. The Guggenheim retrospective drew the largest crowd in the museum's history.",
    encounter: {
      label: "Hilma af Klint Foundation",
      url: "https://hilmaafklint.se/en/",
    },
  },
  fiveWordPitch: {
    pitch: ["Calendar", "that", "knows", "your", "energy"],
    unpack:
      "A scheduling tool that learns from your accepted and declined meetings to figure out when you do focused work, when you crash, and when you're up for talking. Then it defends those windows automatically.",
  },
  invisibleDesign: {
    name: "The brown paper grocery bag",
    description:
      "Patented in 1883 by Charles Stilwell, the flat-bottomed, pleated-side bag has barely changed in 140 years because it can't be improved. It stands on its own, folds flat, holds 20 pounds, and biodegrades. The pleats — the part nobody sees — are the whole trick.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Paper_bag",
  },
  overlookedMedia: {
    title: "The Leftovers (2014–2017)",
    titleUrl: "https://www.imdb.com/title/tt2699128/",
    format: "TV series",
    framing:
      "98% critics on Rotten Tomatoes for its third season. Cancelled after low ratings. Damon Lindelof has called it the most personal thing he'll ever make, and the finale is widely regarded as one of the great TV endings of the decade — by the people who actually finished it.",
    where: {
      label: "Streaming on HBO Max",
      url: "https://www.max.com/",
    },
  },
};

export default dispatch;
