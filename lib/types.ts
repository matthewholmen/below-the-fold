export type Source = {
  name: string;
  url?: string;
};

export type Story = {
  headline: string;
  summary: string;
  sources: Source[];
  image?: {
    src: string;
    alt: string;
    credit?: string;
  };
};

export type Dispatch = {
  issueNumber: number;
  date: string;
  slug: string;
  isIllustrative?: boolean;
  dispatch: Story[];
  slowBurn: {
    headline: string;
    summary: string;
    brokeOn: string;
    sources: Source[];
  };
  followTheMoney: {
    summary: string;
    document: { label: string; url?: string };
    sources: Source[];
  };
  theNumber: {
    value: string;
    context: string;
    sources: Source[];
  };
  blindSpot: {
    headline: string;
    summary: string;
    drivenBy: string;
    ignoredBy: string;
    sources: Source[];
  };
  youShouldKnow: {
    insight: string;
    threadUrl: string;
  };
  showerThought: {
    quote: string;
  };
  wordleWord: {
    word: string;
    definition: string;
    note?: string;
  };
  shortcut: {
    keys: string[];
    platform: string;
    description: string;
  };
  artist: {
    name: string;
    discipline: string;
    pitch: string;
    encounter?: { label: string; url: string };
  };
  fiveWordPitch: {
    pitch: [string, string, string, string, string];
    unpack: string;
  };
  invisibleDesign: {
    name: string;
    description: string;
    wikipediaUrl: string;
  };
  overlookedMedia: {
    title: string;
    titleUrl?: string;
    format: string;
    framing: string;
    where?: { label: string; url: string };
  };
};
