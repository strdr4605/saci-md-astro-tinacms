import { ASSUMPTIONS, COMPANY } from "./company";

// The one answer to "how much does it cost". Each surface uses this text.
export const PRICE_ANSWER = `Prețul depinde de mărime și de cantitate. Sunați la ${COMPANY.phoneDisplay}.`;

export const WHOLESALE_NOTE = "Preț angro: se discută individual.";

// ASSUMPTIONS.pricesIncludeVat is the one source of the VAT text.
export const TVA_LABEL = ASSUMPTIONS.pricesIncludeVat
  ? "cu TVA inclus"
  : "fără TVA";

export const UNIT_OPTIONS = ["buc", "set", "rolă", "kg", "m²", "palet"];

export const formatPrice = (bani: number, unit?: string): string => {
  const unitLabel = unit?.trim() || "buc";

  return `${(bani / 100).toFixed(2)} lei / ${unitLabel}`;
};

export const formatPriceValue = (bani: number): string =>
  (bani / 100).toFixed(2);

export const formatPriceBlock = (
  price: number | undefined,
  unit?: string,
): string => {
  if (!price) {
    return "Preț la cerere";
  }

  return `${formatPrice(price, unit)} · ${TVA_LABEL}\n${WHOLESALE_NOTE}`;
};
