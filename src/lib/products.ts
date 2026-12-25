// Helpers that turn the product front matter into text for the UI.
// The product card and the spec table use them. No Astro import here.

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

// "1000" kg reads better as "1 tonă". Other values stay in kg.
export const capacityLabel = (capacityKg: string): string =>
  capacityKg === "1000" ? "aprox. 1 tonă" : `aprox. ${capacityKg} kg`;

// ---------------------------------------------------------------- details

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
