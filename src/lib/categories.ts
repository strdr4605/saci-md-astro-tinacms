type Category = {
  frontmatter: {
    name?: string;
    order?: number;
    hidden?: boolean;
  };
};

export type CategoryFaq = {
  question: string;
  answer: string;
};

export type CategoryPage = {
  slug: string;
  categoryPath: string;
  title: string;
  description: string;
  h1: string;
  // The direct answer below the h1: what the sacks are and which sizes exist.
  intro: string;
  // The advice text below the product grid.
  paragraphs: string[];
  // Questions with an answer that the product texts give.
  faq: CategoryFaq[];
};

export const SITE_URL = "https://saci.md";

// One landing page per main category, at /categorie/<slug>/.
// The other categories stay as anchors on the home page.
// Each claim about a product comes from the text of that product in
// content/products/. The page adds the address, the hours and the delivery
// from src/lib/company.ts. Do not write those facts here.
export const CATEGORY_PAGES: CategoryPage[] = [
  {
    slug: "polipropilena",
    categoryPath: "content/categories/Polipropilena.md",
    title: "Saci din polipropilenă (rafie) în Chișinău | Saci.md",
    description:
      "Saci din polipropilenă (rafie) pentru cartofi, cereale, făină și zahăr. Mărimi de la 35x65 la 100x150 cm. Depozit în Chișinău, livrare în Moldova.",
    h1: "Saci din polipropilenă (rafie) în Chișinău",
    intro:
      "Sacii din polipropilenă, numiți și saci de rafie, sunt saci țesuți din fire de polipropilenă. Mărimile sunt de la 35 × 65 cm la 100 × 150 cm. Un sac de 50 × 80 cm ține 20–30 kg, iar sacul de 60 × 110 cm ține 60 kg.",
    paragraphs: [
      "Alegeți mărimea după greutatea pe care o puneți într-un sac. Sacul de 50 × 80 cm ține 20–30 kg. Sacul de 50 × 90 cm ține aproximativ 35 kg, iar sacul de 50 × 100 cm ține 40 kg. Sacii de 55 × 100 cm și de 55 × 105 cm țin până la 50 kg. Sacul de 60 × 110 cm ține 60 kg.",
      "Alegeți apoi sacul după produs. Sacul de 50 × 90 cm este potrivit pentru cereale. Sacul de 55 × 100 cm este pentru produse pulverulente sau granulare: zahăr, orez, făină, cereale, sare, îngrășăminte, var, ciment, nisip și furaje. Sacul de 60 × 110 cm este pentru produse chimice, de exemplu îngrășăminte, ciment și uree. Sacul de 100 × 150 cm este pentru produse voluminoase.",
      "Sacul de 50 × 80 cm este țesut din fire cu grosimea de 600–1200 den și este sigilat la un capăt. Sacul de 50 × 100 cm rezistă la apă și la lumină. Sacul de 100 × 150 cm are o țesătură de înaltă densitate și rezistă la expunerea prelungită la razele solare.",
      "Sacul de 50 × 100 cm se livrează în seturi de 100 de bucăți. Sacul de 60 × 110 cm se vinde în seturi de 500 de bucăți.",
    ],
    faq: [
      {
        question: "Câte kilograme ține un sac de rafie de 50 × 80 cm?",
        answer: "Sacul din polipropilenă de 50 × 80 cm ține 20–30 kg.",
      },
      {
        question: "Ce sac din polipropilenă aleg pentru 50 kg?",
        answer:
          "Sacul de 55 × 105 cm are capacitatea de 50 kg. Sacul de 55 × 100 cm ține 45–50 kg.",
      },
      {
        question: "Pot să folosesc sacii din polipropilenă de mai multe ori?",
        answer:
          "Sacul de 50 × 90 cm are o durabilitate ridicată și se poate reutiliza pe termen lung. Sacul de 50 × 100 cm se poate recicla după curățare.",
      },
    ],
  },
  {
    slug: "plasa",
    categoryPath: "content/categories/Plasa.md",
    title: "Saci din plasă pentru legume și fructe, Chișinău | Saci.md",
    description:
      "Saci din plasă pentru cartofi, ceapă, morcov și fructe. Mărimi 30x34, 40x58 și 52x72 cm, pentru 7–35 kg. Depozit în Chișinău, livrare în Moldova.",
    h1: "Saci din plasă pentru legume și fructe în Chișinău",
    intro:
      "Sacii din plasă sunt saci pentru legume și fructe. Plasa lasă aerul să circule și arată conținutul sacului. Avem trei mărimi: 30 × 34 cm pentru aproximativ 7 kg, 40 × 58 cm pentru aproximativ 20 kg și 52 × 72 cm pentru aproximativ 35 kg.",
    paragraphs: [
      "Alegeți mărimea după greutatea pe care o puneți într-un sac. Sacul de 30 × 34 cm este pentru aproximativ 7 kg de legume, de exemplu cartofi, ardei gras, ceapă și morcov, sau de fructe. Sacul de 40 × 58 cm ține aproximativ 20 kg. Sacul de 52 × 72 cm ține aproximativ 35 kg.",
      "Plasa permite circulația aerului. Aceasta menține prospețimea produselor. Plasa rară a sacului de 30 × 34 cm arată clar conținutul.",
      "Sacii de 40 × 58 cm și de 52 × 72 cm sunt din material plastic de tip rașchel. Sacul de 40 × 58 cm are un șnur de legare la gură și se manevrează ușor. Acest sac are culori vii, care pun în valoare fructele și legumele.",
    ],
    faq: [
      {
        question: "Ce sac din plasă ține 20 kg?",
        answer: "Sacul din plasă de 40 × 58 cm ține aproximativ 20 kg.",
      },
      {
        question: "De ce se țin legumele în saci din plasă?",
        answer:
          "Plasa permite circulația aerului. Aceasta menține prospețimea produselor. Conținutul se vede clar prin plasa rară.",
      },
      {
        question: "Cum se închide un sac din plasă?",
        answer: "Sacul de 40 × 58 cm are un șnur de legare la gură.",
      },
    ],
  },
  {
    slug: "polietilena",
    categoryPath: "content/categories/Polietilena.md",
    title: "Saci din polietilenă pentru construcții, Chișinău | Saci.md",
    description:
      "Saci din polietilenă pentru nisip, pietriș și uz gospodăresc. Mărimi de la 32x62 la 50x92 cm, pentru 18–40 kg. Depozit în Chișinău, livrare în Moldova.",
    h1: "Saci din polietilenă în Chișinău",
    intro:
      "Sacii din polietilenă sunt saci din folie pentru pietriș, nisip și produse de uz gospodăresc. Mărimile sunt de la 32 × 62 cm la 50 × 92 cm. Sacii țin de la 18–20 kg până la 30–40 kg, în funcție de mărime.",
    paragraphs: [
      "Sacii de 32 × 62, 35 × 65, 38 × 68 și 43 × 70 cm sunt pentru ambalarea, depozitarea și transportul materialelor ca pietrișul și nisipul. Capacitatea crește cu mărimea: 18–20 kg, 20–22 kg, 22–25 kg și 25 kg.",
      "Sacii de 50 × 80 cm și de 50 × 92 cm sunt pentru transportul și depozitarea produselor de uz gospodăresc. Sacul de 50 × 80 cm are două grosimi. Sacul de 80 de microni ține aproximativ 25 kg și are culoare fumurie. Sacul de 120 de microni ține până la 30 kg.",
      "Sacul de 50 × 92 cm este din polietilenă groasă și ține aproximativ 30–40 kg. Alegeți mărimea după greutatea materialului. La mărimea de 50 × 80 cm, sacul cu folia mai groasă ține o greutate mai mare.",
    ],
    faq: [
      {
        question:
          "Ce diferență este între sacii de 50 × 80 cm de 80 și de 120 de microni?",
        answer:
          "Sacul de 80 de microni ține aproximativ 25 kg și are culoare fumurie. Sacul de 120 de microni ține până la 30 kg.",
      },
      {
        question: "Ce sac din polietilenă aleg pentru nisip sau pietriș?",
        answer:
          "Sacii de 32 × 62, 35 × 65, 38 × 68 și 43 × 70 cm sunt pentru pietriș și nisip. Ei țin de la 18–20 kg până la 25 kg.",
      },
    ],
  },
  {
    slug: "big-bags",
    categoryPath: "content/categories/Big-bags.md",
    title: "Saci Big Bag din polipropilenă în Chișinău | Saci.md",
    description:
      "Saci Big Bag din polipropilenă cu 4 mânere, pentru nisip, cereale și deșeuri în vrac. Capacitate de 500 kg până la 1 tonă. Depozit în Chișinău.",
    h1: "Saci Big Bag în Chișinău",
    intro:
      "Sacii Big Bag sunt containere flexibile din polipropilenă, cu 4 mânere, pentru transportul și depozitarea produselor în vrac. Sacii de 90 × 90 × 90 cm și de 90 × 90 × 110 cm țin aproximativ 500 kg. Sacii de 90 × 90 × 160 cm și de 75 × 110 × 240 cm țin aproximativ 1 tonă.",
    paragraphs: [
      "Alegeți mărimea după greutatea și după volumul produsului. Capacitatea depinde de tipul încărcăturii.",
      "Construcția este diferită de la un model la altul. Sacul de 90 × 90 × 90 cm are fund plan și fustă la gură. Sacul de 90 × 90 × 110 cm are fund plan și gura deschisă, fără deschidere separată pentru încărcare sau descărcare. Sacul de 75 × 110 × 240 cm are un tub de încărcare la gură, care se poate închide, și un tub de descărcare la fund.",
      "Sacul de 75 × 110 × 240 cm are dimensiuni speciale pentru europaleți. El este din polipropilenă ranforsată și se poate folosi de mai multe ori.",
      "Sacii Big Bag se folosesc pentru materiale de construcție, de exemplu nisip, pietriș, pământ, ciment și var. Se folosesc și pentru produse alimentare, de exemplu făină, zahăr, cereale și semințe, și pentru deșeuri lemnoase, metalice și plastice. Pagina fiecărui produs arată utilizările lui. Prețul este per bucată.",
    ],
    faq: [
      {
        question: "Câte kilograme ține un sac Big Bag?",
        answer:
          "Depinde de mărime. Sacii de 90 × 90 × 90 cm și de 90 × 90 × 110 cm țin aproximativ 500 kg. Sacii de 90 × 90 × 160 cm și de 75 × 110 × 240 cm țin aproximativ 1 tonă.",
      },
      {
        question: "Ce sac Big Bag are tub de încărcare și tub de descărcare?",
        answer:
          "Sacul de 75 × 110 × 240 cm are un tub de încărcare la gură, care se poate închide, și un tub de descărcare la fund.",
      },
      {
        question: "Ce sac Big Bag este făcut pentru europalet?",
        answer:
          "Sacul de 75 × 110 × 240 cm are dimensiuni speciale pentru europaleți.",
      },
    ],
  },
];

export function selectCategories<T extends Category>(categories: T[]): T[] {
  return categories
    .filter((category) => !category.frontmatter.hidden)
    .sort((a, b) => {
      const orderA = a.frontmatter.order ?? Number.POSITIVE_INFINITY;
      const orderB = b.frontmatter.order ?? Number.POSITIVE_INFINITY;

      if (orderA !== orderB) return orderA - orderB;

      return (a.frontmatter.name ?? "").localeCompare(b.frontmatter.name ?? "");
    });
}

// Link target for a category in the home page navigation.
// A category with its own page gets the page URL. The other categories keep the anchor.
export function categoryHref(categoryFile: string, categoryName: string): string {
  const page = CATEGORY_PAGES.find((candidate) =>
    categoryFile.includes(candidate.categoryPath),
  );

  return page ? categoryPagePath(page.slug) : `/#${categoryAnchor(categoryName)}`;
}

// Absolute URLs of a category for the machine feeds.
// A category without its own page has no Markdown twin.
export function categoryFeedUrls(
  categoryFile: string,
  categoryName: string,
): { url: string; markdownUrl: string | null } {
  const page = CATEGORY_PAGES.find(
    (candidate) => candidate.categoryPath === categoryFile,
  );

  if (!page) return { url: `${SITE_URL}/#${categoryAnchor(categoryName)}`, markdownUrl: null };

  return {
    url: `${SITE_URL}${categoryPagePath(page.slug)}`,
    markdownUrl: `${SITE_URL}/categorie/${page.slug}.md`,
  };
}

// The id of the home page section of a category that has no page.
// The home page makes the same id from the category name.
export function categoryAnchor(categoryName: string): string {
  return categoryName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function categoryPagePath(slug: string): string {
  return `/categorie/${slug}/`;
}

export function productPath(productSlug: string): string {
  return `/${encodeURIComponent(productSlug)}/`;
}
