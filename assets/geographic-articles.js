const masculine = new Set(
  "BEN BFA BDI TCD EGY SWZ GAB GHA LSO MAR MWI MLI NER SEN SDN SDS TGO ZWE BLZ BRA CAN CHL ECU HTI MEX PAN PRY PER SUR URY AFG AZE BHR BRN BTN KHM QAT KAZ YEM IRN IRQ JPN KEN KWT LAO LBN LKA MMR NPL OMN PAK KGZ TJK TLS TKM UZB VNM MNE GBR VAT KIR PLW VUT".split(" ")
);
const withoutArticle = new Set(
  "AGO BWA CPV DJI MDG MOZ MUS RWA STP ATG BRB CUB DMA GRD HND SLV KNA VCT TTO BGD CYP ISR SGP LIE LUX MLT MCO PRT SMR FJI NRU PNG WSM TON TUV".split(" ")
);
const countryArticles = { BHS: "As", CMR: "Os", COM: "As", SYC: "As", USA: "Os", ARE: "Os", PHL: "As", MDV: "As", NLD: "Os", MHL: "As", SLB: "As" };

const continents = new Set(["africa", "america", "antartida", "asia", "europa", "oceania"]);

export function placeArticle(id) {
  if (continents.has(id)) return "a";
  if (!/^[A-Z]{3}$/.test(id ?? "") || withoutArticle.has(id)) return "";
  return countryArticles[id]?.toLowerCase() ?? (masculine.has(id) ? "o" : "a");
}

export function geographicName(id, name, preposition = "") {
  const article = placeArticle(id);
  const contractions = {
    de: {a: "da", o: "do", as: "das", os: "dos"},
    em: {a: "na", o: "no", as: "nas", os: "nos"},
    a: {a: "à", o: "ao", as: "às", os: "aos"},
  };
  const contracted = contractions[preposition]?.[article];
  return (contracted ? [contracted, name] : [preposition, article, name]).filter(Boolean).join(" ");
}
