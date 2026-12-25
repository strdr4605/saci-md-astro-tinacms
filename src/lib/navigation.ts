// The links of the site navigation. The header and the footer read this file.

import { categoryPagePath } from "./categories";
import { GUIDE_PATH, LEGUME_PATH } from "./legume";

export type NavLink = {
  label: string;
  href: string;
};

// The four category pages, in the order of the header.
export const CATEGORY_LINKS: NavLink[] = [
  { label: "Polipropilenă", href: categoryPagePath("polipropilena") },
  { label: "Plasă", href: categoryPagePath("plasa") },
  { label: "Polietilenă", href: categoryPagePath("polietilena") },
  { label: "Big bags", href: categoryPagePath("big-bags") },
];

export const LEGUME_LINK: NavLink = {
  label: "Saci pentru legume",
  href: LEGUME_PATH,
};

export const GUIDE_LINK: NavLink = { label: "Ghid", href: GUIDE_PATH };

export const CONTACT_LINK: NavLink = { label: "Contact", href: "/contact/" };

export const ABOUT_LINK: NavLink = { label: "Despre noi", href: "/despre-noi/" };

// The header navigation.
export const HEADER_LINKS: NavLink[] = [
  ...CATEGORY_LINKS,
  LEGUME_LINK,
  GUIDE_LINK,
  CONTACT_LINK,
];

// True when the link points to the page that the visitor reads now.
export const isCurrentPage = (href: string, pathname: string): boolean => {
  const normalize = (path: string) => decodeURI(path).replace(/\/+$/, "") || "/";

  return normalize(href) === normalize(pathname);
};
