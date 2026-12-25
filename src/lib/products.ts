// Helpers that turn the product front matter into text for the UI.
// The product card and the spec table use them. No Astro import here.

import { ASSUMPTIONS, COMPANY } from "./company";
import { SITE_URL, productPath } from "./categories";
import { TVA_LABEL, WHOLESALE_NOTE, formatPrice } from "./pricing";

export type ProductFacts = {
  size?: string;
  capacityKg?: string;
  material?: string;
  pack?: string;
  thicknessMicrons?: number;
  specs?: string[];
};

export type SpecRow = {
  label: string;
  value: string;
};

// The product data that the tables, the twins and the feeds read.
export type ProductData = ProductFacts & {
  name: string;
  slug: string;
  price?: number;
  unit?: string;
  outOfStock?: boolean;
};

export type TableCell = string | { text: string; href: string };

export type Table = {
  columns: string[];
  rows: TableCell[][];
};

// The top and the bottom of each big bag, as the product text gives them.
// A product that is not in this list has no such data in its text.
const CONSTRUCTION: Record<string, string> = {
  "saci-big-bags-90x90x90": "Fund plan, fustă la gură",
  "saci-big-bags-90x90x110": "Fund plan, gură deschisă",
  "saci-big-bags-75x110x240": "Tub de încărcare la gură, tub de descărcare la fund",
};

const EMPTY_CELL = "—";

// The first words of a capacity that is a limit: "până la 30".
export const UP_TO = "până la";

// Short labels for the product card, for example "50 × 80 cm", "aprox. 25 kg".
export const productChips = (facts: ProductFacts): string[] =>
  [
    facts.size,
    facts.capacityKg ? capacityLabel(facts.capacityKg) : undefined,
    facts.thicknessMicrons ? `${facts.thicknessMicrons} microni` : undefined,
  ].filter((chip): chip is string => Boolean(chip));

// Rows for the spec table: the structured fields first, then each line of
// `specs` that has the form "label: value" and does not repeat a field.
export const productSpecRows = (facts: ProductFacts): SpecRow[] => {
  const rows: SpecRow[] = [];

  if (facts.size) rows.push({ label: "Dimensiuni", value: facts.size });
  if (facts.capacityKg)
    rows.push({ label: "Capacitate", value: capacityLabel(facts.capacityKg) });
  if (facts.material) rows.push({ label: "Material", value: facts.material });
  if (facts.thicknessMicrons)
    rows.push({ label: "Grosime", value: `${facts.thicknessMicrons} microni` });
  if (facts.pack) rows.push({ label: "Ambalare", value: facts.pack });

  for (const spec of facts.specs ?? []) {
    const row = splitSpec(spec);

    if (row && !isCoveredByField(row.label, facts)) rows.push(row);
  }

  return rows;
};

// The lines of `specs` that are plain sentences, without "label: value".
// The big bags use them for the list of uses.
export const productSpecNotes = (facts: ProductFacts): string[] =>
  (facts.specs ?? [])
    .map((spec) => spec.trim())
    .filter((spec) => spec !== "" && !splitSpec(spec));

// "1000" kg reads better as "1 tonă". A value that starts with "până la"
// is a limit, thus it gets no "aprox.". Other values stay in kg.
// scripts/seo-check.mjs (capacityText) has a copy of this rule.
export const capacityLabel = (capacityKg: string): string => {
  if (capacityKg === "1000") return "aprox. 1 tonă";
  if (capacityKg.startsWith(UP_TO)) return `${capacityKg} kg`;

  return `aprox. ${capacityKg} kg`;
};

// Sort order of a product list: by name, with "50x80" before "50x100".
export const byProductName = (
  a: { data: { name: string } },
  b: { data: { name: string } },
): number => a.data.name.localeCompare(b.data.name, "ro", { numeric: true });

// The paragraphs of the product text.
export const productParagraphs = (body: string | undefined): string[] =>
  (body ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph !== "");

// The table that compares the products of one category.
// A column is in the table only when one product or more has the fact.
// The row of `currentSlug` has no link: it is the page that shows the table.
export const compareTable = (
  products: ProductData[],
  currentSlug?: string,
): Table => {
  const columns = TABLE_COLUMNS.filter(
    (column) =>
      column.always || products.some((product) => column.value(product) !== ""),
  );

  // The first column has the sizes when each product has a size.
  const firstTitle = products.every((product) => product.size)
    ? "Mărime"
    : columns[0].title;

  return {
    columns: columns.map((column, index) =>
      index === 0 ? firstTitle : column.title,
    ),
    rows: products.map((product) =>
      columns.map((column, index) => {
        const text = column.value(product) || EMPTY_CELL;

        if (index !== 0) return text;
        if (product.slug === currentSlug) return `${text} (acest produs)`;

        return { text, href: productPath(product.slug) };
      }),
    ),
  };
};

// The same table as Markdown text, with absolute links.
export const markdownTable = (table: Table): string[] => [
  `| ${table.columns.join(" | ")} |`,
  `| ${table.columns.map(() => "---").join(" | ")} |`,
  ...table.rows.map(
    (row) =>
      `| ${row
        .map((cell) =>
          typeof cell === "string"
            ? cell
            : `[${cell.text}](${SITE_URL}${cell.href})`,
        )
        .join(" | ")} |`,
  ),
];

// One line per product for a Markdown twin: name, link, facts and price.
// scripts/seo-check.mjs reads the product URL and the price text.
export const productMarkdownLine = (product: ProductData): string => {
  const price = product.price
    ? `${formatPrice(product.price, product.unit)} · ${TVA_LABEL}`
    : "Preț la cerere";

  const facts = [...productChips(product), product.pack, price].filter(Boolean);

  return `- [${product.name}](${SITE_URL}${productPath(product.slug)}): ${facts.join(", ")}`;
};

// The price of a product for a table cell or a feed line.
export const priceLabel = (product: ProductData): string =>
  product.price ? formatPrice(product.price, product.unit) : "La cerere";

// The schema.org properties of a Product that come from the product fields.
export const productSchemaFacts = (facts: ProductFacts): object => {
  const properties = [
    facts.capacityKg && {
      "@type": "PropertyValue",
      name: "Capacitate",
      value: capacityLabel(facts.capacityKg),
    },
    facts.pack && {
      "@type": "PropertyValue",
      name: "Ambalare",
      value: facts.pack,
    },
    facts.thicknessMicrons && {
      "@type": "PropertyValue",
      name: "Grosime",
      value: facts.thicknessMicrons,
      unitText: "microni",
    },
  ].filter(Boolean);

  return {
    ...(facts.size ? { size: facts.size } : {}),
    ...(facts.material ? { material: facts.material } : {}),
    ...(properties.length > 0 ? { additionalProperty: properties } : {}),
  };
};

// The Markdown twin of a product page.
// scripts/seo-check.mjs reads the lines "Breadcrumb:" and "Preț:".
export const productMarkdown = (
  product: { data: ProductData; body?: string },
  categoryName: string,
): string => {
  const { data } = product;

  const priceLine = data.price
    ? `${formatPrice(data.price, data.unit)} · ${TVA_LABEL}`
    : "la cerere";

  return [
    `# ${data.name}`,
    "",
    `- Breadcrumb: Home / ${categoryName} / ${data.name}`,
    `- Categorie: ${categoryName}`,
    ...productSpecRows(data).map((row) => `- ${row.label}: ${row.value}`),
    `- Preț: ${priceLine}`,
    `- ${WHOLESALE_NOTE}`,
    // The stock line is written only when the product has `outOfStock`.
    ...(data.outOfStock ? ["- Stoc: epuizat momentan"] : []),
    `- Pagina produsului: ${SITE_URL}${productPath(data.slug)}`,
    "",
    "## Descriere",
    "",
    (product.body ?? "").trim(),
    "",
    ...notesSection(productSpecNotes(data)),
    ...contactMarkdown(),
  ].join("\n");
};

// The contact section at the end of a Markdown twin.
export const contactMarkdown = (): string[] => [
  "## Contact, ridicare și livrare",
  "",
  COMPANY.legalName,
  `Telefon: ${COMPANY.phoneDisplay} (${COMPANY.phoneInternational})`,
  `Adresă: ${COMPANY.address}, ${COMPANY.country}`,
  `Hartă: ${COMPANY.mapUrl}`,
  ...(ASSUMPTIONS.openingHours
    ? [`Program: ${ASSUMPTIONS.openingHours.label}`]
    : []),
  ...(ASSUMPTIONS.delivery ? [ASSUMPTIONS.delivery] : []),
  "",
];

// ---------------------------------------------------------------- details

type TableColumn = {
  title: string;
  // An `always` column stays in the table when all its cells are empty.
  always?: boolean;
  value: (product: ProductData) => string;
};

// The first column is the row header. It is the size, or the name of a
// product that has no size. The thickness makes two equal sizes different.
const TABLE_COLUMNS: TableColumn[] = [
  {
    title: "Produs",
    always: true,
    value: (product) =>
      [
        product.size ?? product.name,
        product.size && product.thicknessMicrons
          ? `${product.thicknessMicrons} microni`
          : "",
      ]
        .filter(Boolean)
        .join(", "),
  },
  {
    title: "Capacitate",
    value: (product) =>
      product.capacityKg ? capacityLabel(product.capacityKg) : "",
  },
  { title: "Construcție", value: (product) => CONSTRUCTION[product.slug] ?? "" },
  { title: "Ambalare", value: (product) => product.pack ?? "" },
  { title: "Preț", always: true, value: priceLabel },
];

const notesSection = (notes: string[]): string[] =>
  notes.length > 0
    ? ["## Utilizare", "", ...notes.map((note) => `- ${note}`), ""]
    : [];

// A label is short and has no sentence punctuation. "Construcții: nisip,
// rumeguș." is a sentence, not a label and a value.
const splitSpec = (spec: string): SpecRow | null => {
  const index = spec.indexOf(":");

  if (index === -1) return null;

  const label = spec.slice(0, index).trim();
  const value = spec.slice(index + 1).trim();

  if (label === "" || value === "" || value.endsWith(".")) return null;

  return { label, value };
};

const isCoveredByField = (label: string, facts: ProductFacts): boolean => {
  const text = label.toLowerCase();

  if (facts.size && text.startsWith("dimensiun")) return true;
  if (facts.capacityKg && (text.startsWith("capacitate") || text.startsWith("greutate")))
    return true;
  if (facts.pack && text.startsWith("ambalare")) return true;

  return false;
};
