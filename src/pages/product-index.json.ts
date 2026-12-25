// The product feed for scripts and agents, at /product-index.json.
// public/webmcp.js reads it. Add fields, but do not rename a field.

import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { ASSUMPTIONS, COMPANY } from "../lib/company";
import { SITE_URL, categoryFeedUrls, productPath } from "../lib/categories";
import {
  GUIDE_DESCRIPTION,
  GUIDE_H1,
  GUIDE_PATH,
  LEGUME_DESCRIPTION,
  LEGUME_H1,
  LEGUME_PATH,
} from "../lib/legume";
import { WHOLESALE_NOTE, formatPrice } from "../lib/pricing";

export const prerender = true;

const SITE = SITE_URL;

// "/ghid/x/" becomes "https://saci.md/ghid/x.md".
const markdownUrl = (path: string) => `${SITE}${path.replace(/\/$/, "")}.md`;

export const GET: APIRoute = async () => {
  const [products, categories] = await Promise.all([
    getCollection("products"),
    getCollection("categories"),
  ]);

  const categoryName = (path: string) =>
    categories.find((c) => c.filePath === path)?.data.name ?? "";

  const data = {
    company: {
      name: COMPANY.legalName,
      site: SITE,
      phone: COMPANY.telHref.replace("tel:", ""),
      phoneDisplay: COMPANY.phoneDisplay,
      address: `${COMPANY.address}, ${COMPANY.country}`,
      map: COMPANY.mapUrl,
      openingHours: ASSUMPTIONS.openingHours?.label ?? null,
      delivery: ASSUMPTIONS.delivery,
    },
    // A category without products is not in the feed.
    categories: categories
      .map((category) => ({
        name: category.data.name,
        ...categoryFeedUrls(category.filePath ?? "", category.data.name),
        productCount: products.filter((p) =>
          category.filePath.includes(p.data.categoryPath),
        ).length,
      }))
      .filter((category) => category.productCount > 0),
    pages: [
      {
        name: LEGUME_H1,
        url: `${SITE}${LEGUME_PATH}`,
        markdownUrl: markdownUrl(LEGUME_PATH),
        description: LEGUME_DESCRIPTION,
      },
      {
        name: GUIDE_H1,
        url: `${SITE}${GUIDE_PATH}`,
        markdownUrl: markdownUrl(GUIDE_PATH),
        description: GUIDE_DESCRIPTION,
      },
      {
        name: "Contact",
        url: `${SITE}/contact/`,
        markdownUrl: `${SITE}/contact.md`,
      },
      {
        name: "Despre noi",
        url: `${SITE}/despre-noi/`,
        markdownUrl: `${SITE}/despre-noi.md`,
      },
    ],
    products: products.map((product) => ({
      name: product.data.name,
      slug: product.data.slug,
      url: `${SITE}${productPath(product.data.slug)}`,
      markdownUrl: `${SITE}/${encodeURIComponent(product.data.slug)}.md`,
      category: categoryName(product.data.categoryPath),
      size: product.data.size ?? null,
      capacityKg: product.data.capacityKg ?? null,
      material: product.data.material ?? null,
      pack: product.data.pack ?? null,
      thicknessMicrons: product.data.thicknessMicrons ?? null,
      specs: product.data.specs ?? [],
      description: product.body.trim(),
      image: product.data.imgSrc,
      outOfStock: product.data.outOfStock ?? false,
      price: product.data.price ? product.data.price / 100 : null,
      priceFormatted: product.data.price
        ? formatPrice(product.data.price, product.data.unit)
        : null,
      currency: "MDL",
      // The unit comes from the product data. A product with a pack is sold by the set.
      unit: product.data.unit ?? (product.data.pack ? "set" : null),
      wholesaleNote: WHOLESALE_NOTE,
    })),
  };

  return new Response(JSON.stringify(data, null, 2), {
    headers: { "Content-Type": "application/json" },
  });
};
