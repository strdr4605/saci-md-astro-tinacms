import { COMPANY } from "./company";
import { formatPrice } from "./pricing";

// The Markdown twins and the feeds read this object.
// The values come from company.ts. Keep the shape.
export const company = {
  name: COMPANY.legalName,
  site: COMPANY.siteUrl,
  phone: COMPANY.phoneInternational,
  address: `${COMPANY.address}, ${COMPANY.country}`,
  map: COMPANY.mapUrl,
};

// The product URL ends with a slash, the same as in the feeds.
const productUrl = (slug: string) =>
  `${company.site}/${encodeURIComponent(slug)}/`;

export const buildIndexMarkdown = (
  products: any[],
  categories: any[],
): string => {
  const categoryName = (path: string) =>
    categories.find((category) => category.filePath === path)?.data.name ?? "";

  const lines = [
    `# saci.md — catalog saci polipropilenă, polietilenă, plasă, big bags`,
    "",
    `${company.name} produce și comercializează saci și ambalaje în Chișinău, Moldova.`,
    "",
    `Telefon: ${company.phone}`,
    `Adresă: ${company.address}`,
    `Hartă: ${company.map}`,
    "",
  ];

  for (const category of categories) {
    const categoryProducts = products.filter((product) =>
      category.filePath.includes(product.data.categoryPath),
    );

    if (categoryProducts.length === 0) continue;

    lines.push(`## ${category.data.name}`, "");

    for (const product of categoryProducts) {
      const specs = (product.data.specs ?? []).join("; ");
      const price = product.data.price
        ? `Preț: ${formatPrice(product.data.price, product.data.unit)}`
        : "Preț: la cerere";

      lines.push(
        `- [${product.data.name}](${productUrl(product.data.slug)}) — ${specs || categoryName(product.data.categoryPath)} · ${price}`,
      );
    }

    lines.push("");
  }

  return lines.join("\n");
};
