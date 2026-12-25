// Text and data of the landing page /saci-pentru-legume/ and of the guide
// /ghid/cum-alegi-sacii-pentru-legume/.
// The pages and the Markdown twins import this file. They do not repeat the text.
//
// Company facts (phone, address, hours, delivery) come from company.ts.
// The tables are made from the product front matter (size, capacityKg, pack).
// The sentences give the same capacities as text: assertCapacityClaims()
// stops the build when a sentence and a product do not agree.

import { ASSUMPTIONS, COMPANY } from "./company";

// ---------------------------------------------------------------- landing

export const LEGUME_PATH = "/saci-pentru-legume/";

export type LegumeFaq = {
  question: string;
  answer: string;
};

export const LEGUME_TITLE =
  "Saci pentru legume în Chișinău: rafie, plasă, polietilenă | Saci.md";

export const LEGUME_DESCRIPTION =
  "Saci pentru legume în Chișinău: rafie din polipropilenă, saci din plasă și polietilenă pentru cartofi, ceapă, morcov. Livrare în Chișinău și în Moldova.";

export const LEGUME_H1 = "Saci pentru legume în Chișinău";

// The five products of the landing page.
export const LEGUME_PRODUCT_SLUGS = [
  "saci-plasa-30x34",
  "saci-plasa-40x58",
  "saci-plasa-52x72",
  "sac-polipropilena-50x80",
  "sac-polipropilena-50x100",
];

// The price comes from the product front matter through src/lib/pricing.ts.
// A product with no price shows "Preț la cerere" from formatPriceBlock.

const PHONE = COMPANY.phoneDisplay;
const HOURS = ASSUMPTIONS.openingHours?.label ?? null;
const DELIVERY = ASSUMPTIONS.delivery;
const PICKUP = `Puteți ridica comanda de la depozitul din ${COMPANY.address}.`;

// The direct answer at the top of the landing page: who, what, where, how.
export const LEGUME_ANSWER = `${COMPANY.legalName} vinde saci pentru legume în Chișinău: saci din plasă, saci de rafie (polipropilenă) și saci din polietilenă, pentru cartofi, ceapă, morcov și alte legume. Depozitul este la ${COMPANY.address}; pentru preț și comandă, sunați la ${PHONE}.`;

// The answer to the most frequent question. The landing page, the guide,
// the FAQ and the twins use this one text.
export const POTATO_QUESTION = "Ce sac aleg pentru 25 kg de cartofi?";

export const POTATO_ANSWER =
  "Pentru aproximativ 25 kg de cartofi, alegeți sacul de rafie (polipropilenă) de 50x80 cm, care ține 20–30 kg. Dacă doriți un sac aerisit, alegeți sacul din plasă de 52x72 cm, care ține aproximativ 35 kg. Sacul din plasă de 40x58 cm ține aproximativ 20 kg.";

// The text below the hero and the text of the Markdown twin.
export const LEGUME_PARAGRAPHS = [
  "Alegeți sacul după două lucruri: greutatea pe care o puneți într-un sac și cât aer trebuie să ajungă la legume. Sacul din plasă lasă aerul să circule. Sacul de rafie este un sac închis și rezistent, pentru cantități mari.",
  `Prețul depinde de mărime și de cantitate. Un produs fără preț afișat are mențiunea „Preț la cerere”: sunați la ${PHONE} și spuneți mărimea și cantitatea. Prețul angro se discută individual.`,
];

export type LegumeMaterial = {
  name: string;
  href: string;
  air: string;
  strength: string;
  use: string;
  paragraph: string;
};

// Plasă, rafie, polietilenă: the columns of the comparison table and one
// paragraph for each material.
export const LEGUME_MATERIALS: LegumeMaterial[] = [
  {
    name: "Plasă",
    href: "/categorie/plasa/",
    air: "Aerul circulă prin ochiuri",
    strength: "Aprox. 7, 20 sau 35 kg, după mărime",
    use: "Cartofi, ceapă, morcov, ardei gras, fructe; marfa se vede prin sac",
    paragraph:
      "Sacii din plasă au ochiuri rare. Aerul circulă prin ele, iar cumpărătorul vede ce este în sac. Avem trei mărimi: 30x34 cm, pentru aproximativ 7 kg, 40x58 cm, pentru aproximativ 20 kg, și 52x72 cm, pentru aproximativ 35 kg. Sacul de 40x58 cm are șnur de legare la gură.",
  },
  {
    name: "Rafie (polipropilenă)",
    href: "/categorie/polipropilena/",
    air: "Sac închis, fără ochiuri",
    strength: "20–30 kg la 50x80 cm, aprox. 40 kg la 50x100 cm",
    use: "Cantități mari de cartofi și ceapă, recolte, cereale, făină, zahăr",
    paragraph:
      "Rafia este numele obișnuit al sacilor țesuți din fire de polipropilenă. Sacul de rafie este închis, fără ochiuri, și se folosește pentru cantități mari. Sacul de 50x80 cm ține 20–30 kg, iar sacul de 50x100 cm ține aproximativ 40 kg. Sacii de 50x100 cm sunt rezistenți la apă și la lumină.",
  },
  {
    name: "Polietilenă",
    href: "/categorie/polietilena/",
    air: "Folie densă, fără aerisire",
    strength: "18–40 kg, după mărime și grosime",
    use: "Nisip, pietriș, pământ, resturi din construcții, gunoi; nu pentru păstrarea legumelor",
    paragraph:
      "Sacii din polietilenă sunt făcuți dintr-o folie densă, care nu lasă să treacă apa și praful. Ei nu sunt aerisiți, de aceea nu sunt potriviți pentru păstrarea legumelor. Se folosesc pentru nisip, pietriș, pământ, resturi din construcții și gunoi.",
  },
];

export type LegumeLink = {
  href: string;
  title: string;
  text: string;
};

export const LEGUME_CATEGORY_LINKS: LegumeLink[] = [
  {
    href: "/categorie/plasa/",
    title: "Saci din plasă",
    text: "Pentru cartofi, ceapă, morcov și fructe.",
  },
  {
    href: "/categorie/polipropilena/",
    title: "Saci din polipropilenă (rafie)",
    text: "Pentru recolte, cereale, făină și zahăr.",
  },
  {
    href: "/categorie/polietilena/",
    title: "Saci din polietilenă",
    text: "Pentru nisip, gunoi și construcții.",
  },
  {
    href: "/categorie/big-bags/",
    title: "Saci Big Bag",
    text: "Pentru aproximativ 500 kg sau 1 tonă.",
  },
];

// One answer for the unit of sale. It names only the products with a
// `pack` value. Do not write "all sacks are sold in sets".
export const PACK_ANSWER = `Depinde de produs. Sacii de polipropilenă de 50x100 cm se livrează în seturi de câte 100 de bucăți, iar sacii de 60x110 cm, în seturi de câte 500 de bucăți. Pentru celelalte mărimi, întrebați la ${PHONE} cum se vând. Prețul angro se discută individual.`;

const DELIVERY_ANSWER = `${DELIVERY} ${PICKUP}`;

const PRICE_ANSWER = `Prețul depinde de mărime, de grosimea materialului și de cantitate. Un produs fără preț afișat are mențiunea „Preț la cerere”. Sunați la ${PHONE} și spuneți mărimea și cantitatea. Prețul angro se discută individual.`;

const HOURS_FAQ: LegumeFaq[] = HOURS
  ? [
      {
        question: "Care este programul depozitului?",
        answer: `Programul este ${HOURS}. Depozitul este la ${COMPANY.address}. Sunați la ${PHONE} înainte de a veni.`,
      },
    ]
  : [];

export const LEGUME_FAQ: LegumeFaq[] = [
  {
    question: POTATO_QUESTION,
    answer: POTATO_ANSWER,
  },
  {
    question: "Ce sac aleg pentru ceapă, morcov și roșii?",
    answer:
      "Alegeți după greutate și după cât aer trebuie să ajungă la legume. Sacul din plasă lasă aerul să circule: 30x34 cm pentru aproximativ 7 kg, 40x58 cm pentru aproximativ 20 kg, 52x72 cm pentru aproximativ 35 kg. Sacul de rafie din polipropilenă este un sac închis și rezistent: 50x80 cm pentru 20–30 kg, 50x100 cm pentru aproximativ 40 kg.",
  },
  {
    question: "Ce diferență este între sacii de rafie și sacii din plasă?",
    answer:
      "Sacii de rafie sunt țesuți din fire de polipropilenă și sunt saci închiși, fără ochiuri. Sacii din plasă au ochiuri rare: aerul circulă, iar cumpărătorul vede ce este în sac. Sacii din polietilenă sunt pentru nisip, gunoi și construcții, nu pentru păstrarea legumelor.",
  },
  {
    question: "Ce înseamnă mărimile 30x34, 40x58, 52x72, 50x80 și 50x100?",
    answer:
      "Sunt dimensiunile sacului, în centimetri. Sacul din plasă de 30x34 cm ține aproximativ 7 kg, cel de 40x58 cm aproximativ 20 kg, iar cel de 52x72 cm aproximativ 35 kg. Sacul de polipropilenă de 50x80 cm ține 20–30 kg, iar cel de 50x100 cm aproximativ 40 kg.",
  },
  {
    question: "Cât costă sacii pentru legume?",
    answer: PRICE_ANSWER,
  },
  {
    question: "Livrați sacii în afara Chișinăului?",
    answer: DELIVERY_ANSWER,
  },
  {
    question: "Pot să cumpăr sacii cu bucata sau numai în seturi?",
    answer: PACK_ANSWER,
  },
  ...HOURS_FAQ,
];

// ---------------------------------------------------------------- guide

export const GUIDE_SLUG = "cum-alegi-sacii-pentru-legume";
export const GUIDE_PATH = `/ghid/${GUIDE_SLUG}/`;

export const GUIDE_TITLE = "Cum alegi saci pentru legume în Chișinău | Saci.md";

export const GUIDE_DESCRIPTION =
  "Ghid pentru sacii de legume în Chișinău: mărimile 30x34, 40x58, 52x72, 50x80 și 50x100 cm cu capacități în kg, rafie, plasă, polietilenă și big bag.";

export const GUIDE_H1 = "Cum alegi saci pentru legume în Chișinău";

export const GUIDE_DATE_PUBLISHED = "2026-11-13";

export const GUIDE_AUTHOR = COMPANY.legalName;

// The products that the guide links to. The same five as the landing page.
export const GUIDE_PRODUCT_SLUGS = LEGUME_PRODUCT_SLUGS;

export const GUIDE_LEAD: string[] = [
  "Alegerea sacului pentru legume depinde de două lucruri: de produsul pe care îl ambalați și de greutatea pe care o puneți într-un sac. Un sac prea mic nu cuprinde marfa, iar un sac prea mare rămâne pe jumătate gol. Ghidul de mai jos explică mărimile, capacitățile și tipul de sac pentru fiecare situație.",
  `La ${COMPANY.name} găsiți saci din plasă, saci de rafie din polipropilenă, saci din polietilenă și big bag-uri. Depozitul este la ${COMPANY.address}. Pentru preț și stoc, sunați la ${PHONE}.`,
];

export type GuideSection = {
  // The anchor of the heading. The table of contents links to it.
  id: string;
  heading: string;
  // The direct answer, shown in a box below the heading.
  answer?: string;
  paragraphs: string[];
};

// The size table of the guide is shown after the section with this id.
export const GUIDE_TABLE_AFTER = "marime";

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: "marime",
    heading: "Cum aleg mărimea sacului",
    answer:
      "Alegeți mărimea după greutatea pe care o puneți într-un sac: plasă 30x34 cm pentru aproximativ 7 kg, plasă 40x58 cm pentru aproximativ 20 kg, rafie 50x80 cm pentru 20–30 kg, plasă 52x72 cm pentru aproximativ 35 kg, rafie 50x100 cm pentru aproximativ 40 kg.",
    paragraphs: [
      "Mărimea se alege în funcție de produs și de greutatea pe care o vindeți într-un sac. Cartofii și ceapa se vând în cantități mari și se manipulează des. Morcovul, roșiile și ardeiul gras sunt legume delicate, care au nevoie de aer.",
      "Capacitatea de încărcare a fiecărui model este cea mai bună referință. Sacul din plasă de 30x34 cm ține aproximativ 7 kg. Sacul din plasă de 40x58 cm ține aproximativ 20 kg. Sacul din plasă de 52x72 cm ține aproximativ 35 kg. Sacul de rafie de 50x80 cm ține 20–30 kg, iar sacul de rafie de 50x100 cm ține aproximativ 40 kg.",
      "Dacă vindeți la kilogram și deschideți sacul la piață, sacul de 30x34 cm este suficient pentru o cantitate mică. Pentru cereale și pentru cantități mari, folosiți sacul de rafie de 50x80 cm sau de 50x100 cm.",
      "Capacitățile sunt aproximative și depind de produs. Lăsați loc liber la gura sacului, pentru legare.",
    ],
  },
  {
    id: "cartofi",
    heading: "Ce sac aleg pentru 25 kg de cartofi",
    answer: POTATO_ANSWER,
    paragraphs: [
      "Ambele tipuri de sac se folosesc pentru cartofi. Diferența este aerisirea. Sacul din plasă lasă aerul să circule și arată marfa. Sacul de rafie este un sac închis și rezistent, pentru transport și pentru cantități mari.",
      "Pentru saci mai grei, sacul de rafie de 50x100 cm ține aproximativ 40 kg. Pentru cantități mici de cartofi, sacul din plasă de 30x34 cm ține aproximativ 7 kg.",
    ],
  },
  {
    id: "plasa",
    heading: "Când folosesc saci din plasă",
    answer:
      "Folosiți sacul din plasă când legumele au nevoie de aer și când cumpărătorul trebuie să vadă marfa: cartofi, ceapă, morcov, ardei gras, fructe.",
    paragraphs: [
      "Sacii din plasă au ochiuri rare. Sacii de 40x58 cm și de 52x72 cm sunt făcuți din material plastic tip rașchel. Aerul circulă liber prin ochiuri, iar cumpărătorul vede clar ce este în sac.",
      "Plasa se folosește pentru cartofi, ceapă, morcov, roșii, ardei gras și fructe. Sacul de 40x58 cm are șnur de legare la gură, iar culorile vii ale plasei pun în valoare marfa la piață și în magazin.",
      "Cele trei mărimi de plasă sunt 30x34 cm, pentru aproximativ 7 kg, 40x58 cm, pentru aproximativ 20 kg, și 52x72 cm, pentru aproximativ 35 kg.",
    ],
  },
  {
    id: "rafie",
    heading: "Când folosesc saci de rafie, adică polipropilenă",
    answer:
      "Folosiți sacul de rafie pentru cantități mari și pentru transport: sacul de 50x80 cm ține 20–30 kg, iar sacul de 50x100 cm ține aproximativ 40 kg.",
    paragraphs: [
      "Rafia este numele obișnuit al sacilor țesuți din polipropilenă. La sacul de 50x80 cm, firele au o grosime cuprinsă între 600 și 1200 den, iar sacul este sigilat la un capăt.",
      "Folosiți rafia pentru cantități mari de cartofi, ceapă și morcov, pentru recolte, cereale, făină și zahăr. Sacul de rafie este un sac închis, fără ochiuri. Dacă legumele au nevoie de aer, alegeți un sac din plasă.",
      "Sacii de 50x100 cm sunt rezistenți la apă și la lumină. Ei se livrează în seturi de câte 100 de bucăți. După curățare, acești saci pot fi reciclați.",
      "Pentru greutăți mai mari există și alte mărimi de rafie: 50x90 cm pentru aproximativ 35 kg, 55x100 cm pentru 45–50 kg, 55x105 cm pentru aproximativ 50 kg și 60x110 cm pentru aproximativ 60 kg.",
    ],
  },
  {
    id: "polietilena-big-bag",
    heading: "Când folosesc saci din polietilenă și big bag-uri",
    answer:
      "Sacii din polietilenă nu sunt pentru păstrarea legumelor. Big bag-urile sunt pentru volume mari: aproximativ 500 kg sau aproximativ 1 tonă, după mărime.",
    paragraphs: [
      "Sacii din polietilenă sunt făcuți dintr-o folie densă de plastic, care nu lasă să treacă apa și praful. Acești saci sunt pentru nisip, pietriș, pământ, resturi din construcții și gunoi. Sacul de polietilenă de 50x80 cm ține aproximativ 25 kg la grosimea de 80 de microni și aproximativ 30 kg la grosimea de 120 de microni.",
      "Pentru legume, polietilena nu este alegerea potrivită: sacul este închis la aer, iar umiditatea rămâne înăuntru.",
      "Big bag-urile sunt saci mari din polipropilenă, cu 4 mânere. Sacii Big Bag de 90x90x90 cm și de 90x90x110 cm țin aproximativ 500 kg. Sacii Big Bag de 90x90x160 cm și de 75x110x240 cm țin aproximativ 1 tonă.",
      "Numai sacul Big Bag de 75x110x240 cm are tub de încărcare și tub de descărcare. Mărimea lui este potrivită pentru europalet. Big bag-ul se folosește pentru recolte și volume mari: cereale, nisip, pământ și materiale de construcție.",
    ],
  },
  {
    id: "pret",
    heading: "Cât costă sacii pentru legume",
    answer: `Un produs fără preț afișat are mențiunea „Preț la cerere”. Sunați la ${PHONE}: prețul depinde de mărime, de grosime și de cantitate, iar prețul angro se discută individual.`,
    paragraphs: [
      "Prețul depinde de mărimea sacului, de grosimea materialului și de cantitatea comandată. Pentru comenzi angro, prețul se discută individual.",
      `Sunați la ${PHONE} și spuneți ce tip de sac, ce mărime și ce cantitate doriți. La telefon aflați prețul și stocul pentru comanda dumneavoastră.`,
      `Modul de vânzare depinde de produs. Sacii de polipropilenă de 50x100 cm se livrează în seturi de câte 100 de bucăți, iar sacii de 60x110 cm, în seturi de câte 500 de bucăți. Pentru celelalte mărimi, întrebați la telefon cum se vând.`,
    ],
  },
  {
    id: "livrare",
    heading: "Livrare și contact în Chișinău",
    answer: DELIVERY_ANSWER,
    paragraphs: [
      `Depozitul este la ${COMPANY.address}, ${COMPANY.country}.${HOURS ? ` Programul este ${HOURS}.` : ""} Sunați la ${PHONE} înainte de a comanda.`,
      "La telefon spuneți produsul, mărimea, cantitatea și locul de livrare. Tot la telefon aflați prețul, costul livrării și termenul.",
    ],
  },
];

export const GUIDE_FAQ: LegumeFaq[] = [
  {
    question: POTATO_QUESTION,
    answer: POTATO_ANSWER,
  },
  {
    question: "Ce diferență este între rafie, plasă și polietilenă?",
    answer:
      "Rafia este sacul țesut din fire de polipropilenă: un sac închis și rezistent, pentru cantități mari. Plasa are ochiuri rare, lasă aerul să circule și arată marfa. Polietilena este o folie densă, care nu lasă apa și praful să treacă, și este pentru nisip, gunoi și construcții.",
  },
  {
    question: "Cât ține un sac Big Bag?",
    answer:
      "Depinde de mărime. Sacii Big Bag de 90x90x90 cm și de 90x90x110 cm țin aproximativ 500 kg. Sacii Big Bag de 90x90x160 cm și de 75x110x240 cm țin aproximativ 1 tonă.",
  },
  {
    question: "Cum se calculează prețul sacilor?",
    answer: PRICE_ANSWER,
  },
  {
    question: "Sacii se vând cu bucata sau în seturi?",
    answer: PACK_ANSWER,
  },
  {
    question: "Livrați sacii pentru legume în Chișinău și în Moldova?",
    answer: DELIVERY_ANSWER,
  },
  ...HOURS_FAQ,
];

// ---------------------------------------------------------------- tables

// The product fields that the tables read. `entry.data` has this shape.
export type SackFacts = {
  name: string;
  slug: string;
  categoryPath: string;
  size?: string;
  capacityKg?: string;
  pack?: string;
};

export const MESH_CATEGORY_PATH = "content/categories/Plasa.md";
export const RAFIE_CATEGORY_PATH = "content/categories/Polipropilena.md";

// The weights of the table "Ce sac alegeți după greutate", in kg.
export const WEIGHT_STEPS = [7, 20, 25, 30, 35, 40, 50, 60];

export type WeightRow = {
  weightKg: number;
  mesh: SackFacts | null;
  rafie: SackFacts | null;
};

// One row for each weight: the smallest mesh sack and the smallest rafie sack
// that hold the weight. A row with no sack is left out.
export const weightRows = (products: SackFacts[]): WeightRow[] => {
  const mesh = products.filter((p) => p.categoryPath === MESH_CATEGORY_PATH);
  const rafie = products.filter((p) => p.categoryPath === RAFIE_CATEGORY_PATH);

  return WEIGHT_STEPS.map((weightKg) => ({
    weightKg,
    mesh: smallestSackFor(weightKg, mesh),
    rafie: smallestSackFor(weightKg, rafie),
  })).filter((row) => row.mesh || row.rafie);
};

// What each of the five sizes is used for. The use comes from the product
// text. The size and the capacity come from the product fields.
const GUIDE_SIZE_USES: Record<string, { type: string; use: string }> = {
  "saci-plasa-30x34": {
    type: "Plasă",
    use: "Cantități mici de cartofi, ceapă, morcov, ardei gras, fructe",
  },
  "saci-plasa-40x58": {
    type: "Plasă",
    use: "Cartofi, ceapă, morcov; sac aerisit, cu șnur de legare",
  },
  "saci-plasa-52x72": {
    type: "Plasă",
    use: "Cartofi, ceapă, morcov; sac aerisit pentru greutăți mai mari",
  },
  "sac-polipropilena-50x80": {
    type: "Rafie (polipropilenă)",
    use: "Cartofi, ceapă, recolte, cereale",
  },
  "sac-polipropilena-50x100": {
    type: "Rafie (polipropilenă)",
    use: "Cantități mari de cartofi, ceapă, cereale",
  },
};

export type GuideSize = {
  slug: string;
  size: string;
  type: string;
  capacity: string;
  use: string;
};

// The rows of the size table of the guide, in the order of the slugs.
export const guideSizeRows = (products: SackFacts[]): GuideSize[] =>
  GUIDE_PRODUCT_SLUGS.flatMap((slug) => {
    const product = products.find((p) => p.slug === slug);

    if (!product) return [];

    return [
      {
        slug,
        size: sizeLabel(product.size) || product.name,
        type: GUIDE_SIZE_USES[slug]?.type ?? "",
        capacity: capacityText(product.capacityKg),
        use: GUIDE_SIZE_USES[slug]?.use ?? "",
      },
    ];
  });

// "50 × 80 cm" becomes "50x80 cm". The prose of the site uses the "x" form.
export const sizeLabel = (size?: string): string =>
  (size ?? "").replace(/\s*×\s*/g, "x");

// "20–30" becomes "20–30 kg", "35" becomes "aprox. 35 kg",
// "1000" becomes "aprox. 1 tonă". An empty value gives "–".
export const capacityText = (capacityKg?: string): string => {
  if (!capacityKg) return "–";
  if (capacityKg === "1000") return "aprox. 1 tonă";

  return /\d\D+\d/.test(capacityKg) ? `${capacityKg} kg` : `aprox. ${capacityKg} kg`;
};

// One short line of facts for a product, for the Markdown twins:
// "50x80 cm, 20–30 kg".
export const sackFactLine = (product: SackFacts): string =>
  [
    sizeLabel(product.size),
    product.capacityKg ? capacityText(product.capacityKg) : "",
    product.pack ?? "",
  ]
    .filter(Boolean)
    .join(", ");

// The capacities that the sentences of this file give, by product slug.
// When the owner changes a product, the build stops here: change the text
// of this file, then change this list.
const CAPACITY_CLAIMS: Record<string, string> = {
  "saci-plasa-30x34": "7",
  "saci-plasa-40x58": "20",
  "saci-plasa-52x72": "35",
  "sac-polipropilena-50x80": "20–30",
  "sac-polipropilena-50x90": "35",
  "sac-polipropilena-50x100": "40",
  "sac-polipropilena-55x100": "45–50",
  "sac-polipropilena-55x105": "50",
  "sac-polipropilena-60x110": "60",
  "saci-polietilena-50x80-80mk": "25",
  "saci-polietilena-50x80-120mk": "30",
  "saci-big-bags-90x90x90": "500",
  "saci-big-bags-90x90x110": "500",
  "saci-big-bags-90x90x160": "1000",
  "saci-big-bags-75x110x240": "1000",
};

export const assertCapacityClaims = (products: SackFacts[]): void => {
  for (const [slug, claim] of Object.entries(CAPACITY_CLAIMS)) {
    const product = products.find((p) => p.slug === slug);

    if (product && product.capacityKg !== claim) {
      throw new Error(
        `src/lib/legume.ts says ${claim} kg for ${slug}, the product says ${product.capacityKg ?? "nothing"}. Change the text of legume.ts.`,
      );
    }
  }
};

// ---------------------------------------------------------------- details

// The lowest and the highest number of a capacity: "20–30" gives 20 and 30.
const capacityRange = (capacityKg?: string): { min: number; max: number } | null => {
  const numbers = (capacityKg ?? "").match(/\d+/g)?.map(Number) ?? [];

  if (numbers.length === 0) return null;

  return { min: Math.min(...numbers), max: Math.max(...numbers) };
};

// The smallest sack that holds the weight. A sack with a range, for example
// 20–30 kg, is not an answer for a weight below the range.
const smallestSackFor = (weightKg: number, sacks: SackFacts[]): SackFacts | null => {
  const candidates = sacks
    .map((sack) => ({ sack, range: capacityRange(sack.capacityKg) }))
    .filter((entry) => entry.range && entry.range.max >= weightKg)
    .sort((a, b) => a.range!.max - b.range!.max);

  const best = candidates[0];

  if (!best) return null;

  const isRange = best.range!.min < best.range!.max;

  if (isRange && best.range!.min > weightKg) return null;

  return best.sack;
};
