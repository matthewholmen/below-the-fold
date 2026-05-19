// Resolve a publication name to its homepage URL.
// Used by SourceList to make every source pill clickable even when the
// dispatch data file didn't specify a per-source URL.
// If a publication isn't in the map, we fall back to a Google search for
// the name — clickable and somewhere useful, never dead.

const PUBLICATION_HOMEPAGES: Record<string, string> = {
  Reuters: "https://www.reuters.com",
  AP: "https://apnews.com",
  "Mongolia News Agency": "https://montsame.mn/en",
  "Mining Journal": "https://www.mining-journal.com",
  "Stat News": "https://www.statnews.com",
  "Federal Register": "https://www.federalregister.gov",
  "Center for Science in the Public Interest": "https://www.cspinet.org",
  "Le Monde Afrique": "https://www.lemonde.fr/afrique",
  "African Arguments": "https://africanarguments.org",
  Euractiv: "https://www.euractiv.com",
  Digi24: "https://www.digi24.ro",
  "ECDC weekly bulletin": "https://www.ecdc.europa.eu",
  CalMatters: "https://calmatters.org",
  "Canary Media": "https://www.canarymedia.com",
  Tempo: "https://en.tempo.co",
  "Access Now": "https://www.accessnow.org",
  "WKBN-27": "https://www.wkbn.com",
  "ProPublica (Sept 2025 follow-up)": "https://www.propublica.org",
  ProPublica: "https://www.propublica.org",
  Reason: "https://reason.com",
  "Texas Tribune": "https://www.texastribune.org",
  "Electronic Frontier Foundation": "https://www.eff.org",
  EFF: "https://www.eff.org",
  "Bloomberg Línea": "https://www.bloomberglinea.com",
  "Ámbito Financiero": "https://www.ambito.com",
  "Idaho Statesman": "https://www.idahostatesman.com",
  "Mountain West News Bureau": "https://www.mountainwestnews.org",
  "The Lancet": "https://www.thelancet.com",
  Devex: "https://www.devex.com",
  BloombergNEF: "https://about.bnef.com",
  "Agri-Pulse": "https://www.agri-pulse.com",
  "Delta Farm Press": "https://www.farmprogress.com/delta-farm-press",
  "Miami Herald": "https://www.miamiherald.com",
  WLRN: "https://www.wlrn.org",
  "The Markup": "https://themarkup.org",
  "Vermont Public": "https://www.vermontpublic.org",
  Sermitsiaq: "https://sermitsiaq.ag",
  "Arctic Today": "https://www.arctictoday.com",
  "Daily Memphian": "https://dailymemphian.com",
  MLK50: "https://mlk50.com",
  "Nikkei Asia": "https://asia.nikkei.com",
  SpaceNews: "https://spacenews.com",
  "Balkan Green Energy News": "https://balkangreenenergynews.com",
  Law360: "https://www.law360.com",
  "American Prospect": "https://prospect.org",
  "Honolulu Civil Beat": "https://www.civilbeat.org",
  "Military.com": "https://www.military.com",
  "Washington Examiner": "https://www.washingtonexaminer.com",
  "DoD press release": "https://www.defense.gov/News/Releases/",
  Politico: "https://www.politico.com",
  "Defense News": "https://www.defensenews.com",
  Sludge: "https://readsludge.com",
  Bloomberg: "https://www.bloomberg.com",
};

export function resolveSourceUrl(name: string, override?: string): string {
  if (override) return override;
  const direct = PUBLICATION_HOMEPAGES[name];
  if (direct) return direct;
  return `https://www.google.com/search?q=${encodeURIComponent(name)}`;
}
