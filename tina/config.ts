import { defineConfig } from "tinacms";
import { UNIT_OPTIONS } from "../src/lib/pricing";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "master";

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/schema/
  schema: {
    collections: [
      {
        name: "categories",
        label: "Categorii",
        path: "content/categories",
        format: "md",
        fields: [
          { name: "name", label: "Category Name", type: "string" },
          {
            name: "order",
            label: "Ordine",
            type: "number",
            description: "Ordinea afișării categoriei. Numerele mai mici apar primele.",
          },
          {
            name: "hidden",
            label: "Ascunsă",
            type: "boolean",
            description:
              "Dacă este activat, categoria nu apare în site (navigare și catalog).",
          },
        ],
      },

      {
        name: "products",
        label: "Produse",
        path: "content/products",
        fields: [
          {
            type: "string",
            name: "name",
            label: "Nume",
            description: "Numele produsului",
            isTitle: true,
            required: true,
          },
          {
            type: "image",
            label: "Imagine produs",
            name: "imgSrc",
          },
          {
            type: "string",
            name: "body",
            label: "Descriere",
            description: "Descrierea produsului",
            isBody: true,
          },
          {
            type: "string",
            name: "specs",
            label: "Specs",
            description: "Specificații produs. Listă caracteristici",
            list: true,
          },
          {
            type: "string",
            name: "slug",
            label: "Link",
            description: "Exemplu: /big-bag-50x50-100mk",
          },
          {
            name: "categoryPath",
            label: "Category",
            description: "Categoria din care face parte",
            type: "reference",
            collections: ["categories"],
          },
          {
            type: "number",
            name: "price",
            label: "Preț (bani)",
            description: "Ex: 4500 = 45 lei / buc",
            required: false,
          },
          {
            type: "string",
            name: "unit",
            label: "Unitate",
            description: "Unitatea de vânzare a produsului",
            required: false,
            options: UNIT_OPTIONS,
          },
          // Structured facts for the product card and the spec table.
          // src/content.config.ts has the same fields. Keep the two files in sync.
          {
            type: "string",
            name: "size",
            label: "Dimensiuni",
            description: "Lățime × lungime, în cm. Exemplu: 50 × 80 cm",
            required: false,
          },
          {
            type: "string",
            name: "capacityKg",
            label: "Capacitate (kg)",
            description: "Numai numărul sau intervalul. Exemplu: 20–30",
            required: false,
          },
          {
            type: "string",
            name: "material",
            label: "Material",
            description: "Exemplu: Polipropilenă",
            required: false,
          },
          {
            type: "string",
            name: "pack",
            label: "Ambalare",
            description: "Exemplu: set de 100 buc",
            required: false,
          },
          {
            type: "number",
            name: "thicknessMicrons",
            label: "Grosime (microni)",
            description: "Exemplu: 80",
            required: false,
          },
          {
            type: "boolean",
            name: "outOfStock",
            label: "Stoc temporar epuizat",
            description: "Marchează produsul ca fiind temporar epuizat",
          },
        ],
      },
    ],
  },
});
