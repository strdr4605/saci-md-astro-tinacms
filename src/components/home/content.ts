// The text and the data of the home page.
// The HTML page (index.astro) and its Markdown twin (index.md.ts) read this
// file, so the two always give the same facts.
// Company facts come from company.ts. Product facts come from the product files.

import { ASSUMPTIONS, COMPANY } from "../../lib/company";
import { CATEGORY_PAGES, categoryPagePath } from "../../lib/categories";
import { GUIDE_PATH, LEGUME_PATH, PACK_ANSWER } from "../../lib/legume";

// ---------------------------------------------------------------- head

// The title has 60 characters or less. The description has 160 or less.
export const HOME_TITLE = `Saci rafie, plasă, polietilenă, Big Bag ${COMPANY.city} | Saci.md`;

export const HOME_DESCRIPTION = `Saci din polipropilenă (rafie), plasă și polietilenă, saci Big Bag. Depozit în ${COMPANY.address}. Comenzi la telefon: ${COMPANY.phoneDisplay}.`;

// ---------------------------------------------------------------- hero

export const HOME_H1 = `Saci și Big Bag-uri în ${COMPANY.city}`;

export const HOME_LEAD =
  "Saci din polipropilenă (rafie), plasă și polietilenă pentru legume, cereale, construcții și gospodărie.";

// ---------------------------------------------------------------- facts

export type HomeFact = {
  icon: "pin" | "truck" | "phone" | "clock";
  title: string;
  text: string;
  href?: string;
};

// A fact without a value in company.ts is not in the list.
export const HOME_FACTS: HomeFact[] = [
  {
    icon: "pin",
    title: `Depozit în ${COMPANY.city}`,
    text: COMPANY.address,
    href: COMPANY.mapUrl,
  },
  ...(ASSUMPTIONS.delivery
    ? [{ icon: "truck" as const, title: "Livrare", text: ASSUMPTIONS.delivery }]
    : []),
  {
    icon: "phone",
    title: "Comenzi prin telefon",
    text: COMPANY.phoneDisplay,
    href: COMPANY.telHref,
  },
  ...(ASSUMPTIONS.openingHours
    ? [
        {
          icon: "clock" as const,
          title: "Program",
          text: ASSUMPTIONS.openingHours.label,
        },
      ]
    : []),
];

// ---------------------------------------------------------------- uses

export type UseTile = {
  title: string;
  text: string;
  linkLabel: string;
  href: string;
};

// The anchor of the catalog section that has no category page.
export const PACKING_ANCHOR = "plasa-tubulara-si-stretch";

// The uses come from the category texts and from the product texts.
export const USE_TILES: UseTile[] = [
  {
    title: "Legume și fructe",
    text: "Cartofi, ceapă, morcov, ardei gras și fructe.",
    linkLabel: "Saci pentru legume",
    href: LEGUME_PATH,
  },
  {
    title: "Cereale, făină, furaje",
    text: "Cereale, porumb, făină, zahăr și furaje.",
    linkLabel: "Saci din polipropilenă",
    href: categoryPagePath("polipropilena"),
  },
  {
    title: "Construcții și moloz",
    text: "Nisip, pietriș, pământ și resturi din construcții.",
    linkLabel: "Saci din polietilenă",
    href: categoryPagePath("polietilena"),
  },
  {
    title: "Vrac 500 kg – 1 tonă",
    text: "Cereale, nisip și deșeuri în saci cu 4 mânere.",
    linkLabel: "Saci Big Bag",
    href: categoryPagePath("big-bags"),
  },
  {
    title: "Ambalare",
    text: "Folie stretch pentru paleți și plasă tubulară.",
    linkLabel: "Stretch și plasă tubulară",
    href: `#${PACKING_ANCHOR}`,
  },
];

// ---------------------------------------------------------------- order

export type OrderStep = {
  title: string;
  text: string;
};

export const ORDER_STEPS: OrderStep[] = [
  {
    title: `Sunați la ${COMPANY.phoneDisplay}`,
    text: ASSUMPTIONS.openingHours
      ? `Comenzile se fac prin telefon. Program: ${ASSUMPTIONS.openingHours.label}.`
      : "Comenzile se fac prin telefon.",
  },
  {
    title: "Stabilim cantitatea și prețul",
    text: "Spuneți-ne mărimea și cantitatea. Vă comunicăm prețul și stocul.",
  },
  {
    title: "Ridicați comanda sau cereți livrare",
    text: [
      `Ridicați comanda de la depozitul din ${COMPANY.address}.`,
      ASSUMPTIONS.delivery,
    ]
      .filter(Boolean)
      .join(" "),
  },
];

// ---------------------------------------------------------------- answers

export type HomeLink = {
  label: string;
  href: string;
};

// Short answers. Each one has a link to the page with the details.
export const HOME_SUMMARY: Array<{ text: string; link: HomeLink }> = [
  {
    text: `Saci.md este site-ul firmei ${COMPANY.legalName}, cu depozit în ${COMPANY.address}.`,
    link: { label: "Contact și hartă", href: "/contact/" },
  },
  {
    text: "Sacii din polipropilenă (rafie) sunt saci țesuți, pentru cartofi, cereale, făină, zahăr și furaje. Un sac de 50 × 80 cm ține 20–30 kg.",
    link: {
      label: "Saci din polipropilenă",
      href: categoryPagePath("polipropilena"),
    },
  },
  {
    text: "Sacii din plasă lasă aerul să circule. Avem trei mărimi, pentru aproximativ 7, 20 și 35 kg.",
    link: { label: "Saci din plasă", href: categoryPagePath("plasa") },
  },
  {
    text: "Sacii din polietilenă nu lasă să treacă apa și praful. Sunt pentru nisip, pietriș, resturi din construcții și uz gospodăresc.",
    link: {
      label: "Saci din polietilenă",
      href: categoryPagePath("polietilena"),
    },
  },
  {
    text: "Sacii Big Bag au 4 mânere și țin aproximativ 500 kg sau aproximativ 1 tonă, în funcție de mărime.",
    link: { label: "Saci Big Bag", href: categoryPagePath("big-bags") },
  },
  {
    text: "Pentru cartofi, ceapă și morcov avem o pagină cu mărimile potrivite și un ghid de alegere.",
    link: { label: "Saci pentru legume", href: LEGUME_PATH },
  },
];

export const HOME_GUIDE_LINK: HomeLink = {
  label: "Ghid: cum alegeți sacii pentru legume",
  href: GUIDE_PATH,
};

export type HomeFaqItem = {
  question: string;
  answer: string;
};

export const HOME_FAQ: HomeFaqItem[] = [
  {
    question: `De unde cumpăr saci în ${COMPANY.city}?`,
    answer: [
      `De la depozitul ${COMPANY.name}, ${COMPANY.address}.`,
      `Sunați la ${COMPANY.phoneDisplay} înainte de a veni, ca să confirmați mărimea și stocul.`,
      ASSUMPTIONS.openingHours
        ? `Program: ${ASSUMPTIONS.openingHours.label}.`
        : null,
    ]
      .filter(Boolean)
      .join(" "),
  },
  {
    question: "Ce sac aleg pentru 25 kg de cartofi?",
    answer:
      "Sacul de rafie (polipropilenă) de 50 × 80 cm ține 20–30 kg. Este un sac închis și rezistent. Dacă doriți un sac aerisit, sacul din plasă de 52 × 72 cm ține aproximativ 35 kg, iar sacul din plasă de 40 × 58 cm ține aproximativ 20 kg.",
  },
  {
    question: "Ce mărimi au sacii Big Bag și ce greutate țin?",
    answer:
      "Sacii Big Bag de 90 × 90 × 90 cm și de 90 × 90 × 110 cm țin aproximativ 500 kg. Sacii de 90 × 90 × 160 cm și de 75 × 110 × 240 cm țin aproximativ 1 tonă. Sacul de 75 × 110 × 240 cm are tub de încărcare și tub de descărcare.",
  },
  {
    question: "Cum comand saci?",
    answer: `Sunați la ${COMPANY.phoneDisplay}. Spuneți mărimea și cantitatea. Vă comunicăm prețul și stocul. Apoi ridicați comanda de la depozit sau cereți livrare.`,
  },
  ...(ASSUMPTIONS.delivery
    ? [
        {
          question: "Livrați sacii?",
          answer: `${ASSUMPTIONS.delivery} Puteți ridica comanda și de la depozitul din ${COMPANY.address}.`,
        },
      ]
    : []),
  {
    question: "Cât costă sacii?",
    answer: `Prețul depinde de mărimea sacului și de cantitate. Sunați la ${COMPANY.phoneDisplay}.`,
  },
  {
    question: "Sacii se vând cu bucata sau în seturi?",
    answer: PACK_ANSWER,
  },
];

// ---------------------------------------------------------------- catalog

export type CatalogProduct = {
  name: string;
  slug: string;
  imgSrc: string;
  categoryPath: string;
  specs?: string[];
  price?: number;
  unit?: string;
  outOfStock?: boolean;
  size?: string;
  capacityKg?: string;
  material?: string;
  pack?: string;
  thicknessMicrons?: number;
};

export type CatalogGroup = {
  // The name of the category, as written in the content file.
  name: string;
  // The id of the section on the home page.
  anchor: string;
  // The category page. Null when the category has no page.
  pageHref: string | null;
  products: CatalogProduct[];
};

type CategoryEntry = {
  filePath?: string;
  data: { name: string; order?: number; hidden?: boolean };
};

type ProductEntry = { data: CatalogProduct };

// The visible categories in their order, each with its products from the
// smallest size to the largest. A category without products is not in the list.
export const buildCatalog = (
  products: ProductEntry[],
  categories: CategoryEntry[],
): CatalogGroup[] =>
  categories
    .filter((category) => !category.data.hidden)
    .sort(
      (a, b) =>
        (a.data.order ?? Number.POSITIVE_INFINITY) -
          (b.data.order ?? Number.POSITIVE_INFINITY) ||
        a.data.name.localeCompare(b.data.name),
    )
    .map((category) => {
      const page = CATEGORY_PAGES.find((candidate) =>
        (category.filePath ?? "").includes(candidate.categoryPath),
      );

      return {
        name: category.data.name,
        anchor: page?.slug ?? slugify(category.data.name),
        pageHref: page ? categoryPagePath(page.slug) : null,
        products: products
          .map((product) => product.data)
          .filter((product) =>
            (category.filePath ?? "").includes(product.categoryPath),
          )
          .sort(compareBySize),
      };
    })
    .filter((group) => group.products.length > 0);

// "1 produs", "8 produse", "24 de produse": Romanian adds "de" from 20.
export const countLabel = (count: number): string => {
  if (count === 1) return "1 produs";

  const lastTwo = count % 100;

  return lastTwo >= 1 && lastTwo <= 19 ? `${count} produse` : `${count} de produse`;
};

// ---------------------------------------------------------------- weights

export type WeightRow = {
  label: string;
  products: Array<{ label: string; capacity: string; href: string }>;
};

type WeightBand = { label: string; min: number; max: number };

// A product is in each band that its capacity range touches.
const WEIGHT_BANDS: WeightBand[] = [
  { label: "Până la 10 kg", min: 0, max: 10 },
  { label: "20–25 kg", min: 18, max: 25 },
  { label: "30–40 kg", min: 30, max: 40 },
  { label: "45–60 kg", min: 45, max: 60 },
  { label: "Aprox. 500 kg", min: 500, max: 500 },
  { label: "Aprox. 1 tonă", min: 1000, max: 1000 },
];

// The rows of the table "Ce greutate puneți în sac?".
// A product without `capacityKg` is not in the table.
export const buildWeightRows = (
  catalog: CatalogGroup[],
  productHref: (slug: string) => string,
): WeightRow[] =>
  WEIGHT_BANDS.map((band) => ({
    label: band.label,
    products: catalog.flatMap((group) =>
      group.products
        .filter((product) => {
          const range = capacityRange(product.capacityKg);

          return range !== null && range[0] <= band.max && range[1] >= band.min;
        })
        .map((product) => ({
          label: [
            group.name,
            product.size,
            product.thicknessMicrons
              ? `${product.thicknessMicrons} microni`
              : null,
          ]
            .filter(Boolean)
            .join(", "),
          capacity:
            product.capacityKg === "1000" ? "1 tonă" : `${product.capacityKg} kg`,
          href: productHref(product.slug),
        })),
    ),
  })).filter((row) => row.products.length > 0);

// ---------------------------------------------------------------- details

// "20–30" gives [20, 30]. "35" gives [35, 35]. No number gives null.
const capacityRange = (capacityKg?: string): [number, number] | null => {
  const numbers = (capacityKg?.match(/\d+/g) ?? []).map(Number);

  if (numbers.length === 0) return null;

  return [Math.min(...numbers), Math.max(...numbers)];
};

// Sort by the product of the numbers of `size` (the area or the volume),
// then by thickness. A product without `size` goes to the end.
const compareBySize = (a: CatalogProduct, b: CatalogProduct): number => {
  const measureA = sizeMeasure(a.size);
  const measureB = sizeMeasure(b.size);

  if (measureA !== measureB) return measureA - measureB;

  return (a.thicknessMicrons ?? 0) - (b.thicknessMicrons ?? 0);
};

const sizeMeasure = (size?: string): number => {
  const numbers = (size?.match(/\d+/g) ?? []).map(Number);

  if (numbers.length === 0) return Number.POSITIVE_INFINITY;

  return numbers.reduce((total, value) => total * value, 1);
};

// "Plasă tubulară și stretch" gives "plasa-tubulara-si-stretch".
const slugify = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
