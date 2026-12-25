---
name: saci-catalog-search
description: Găsește sacul potrivit pe saci.md (polipropilenă, polietilenă, plasă, big bags, stretch) după dimensiuni, capacitate sau domeniu de utilizare. Folosește la întrebări de tip "ce saci aveți pentru cartofi / zahăr / făină / cereale / gunoi / construcții". Use when someone needs a bag size or material for a use case.
---

# Căutare produse pe saci.md

## 1. Alege sursa de date

| Sursă | Când o folosești |
|---|---|
| `https://saci.md/product-index.json` | Caută produse cu filtre (categorie, text, specificații, preț, stoc) |
| `https://saci.md/index.md` | Catalogul complet în Markdown, cu linkuri pe fiecare produs |
| `https://saci.md/<slug>.md` | Pagina unui produs în Markdown (descriere + specificații) |
| `https://saci.md/saci-pentru-legume.md` | Ce sac se alege pentru legume, după greutate |
| `https://saci.md/ghid/cum-alegi-sacii-pentru-legume.md` | Ghidul: mărimi, capacități, materiale |
| `https://saci.md/llms.txt` | Datele companiei și capacitățile pe mărimi |
| `https://saci.md/.well-known/ai-catalog.json` | Manifestul de descoperire cu toate produsele |

## 2. Filtrează după nevoia clientului

- **Legume și fructe, sac aerisit** → Plasă: 30x34 (aprox. 7 kg), 40x58 (aprox. 20 kg), 52x72 (aprox. 35 kg).
- **Legume în cantități mari, cereale, făină, zahăr** → Polipropilenă (rafie): sac țesut din fire de polipropilenă.
- **Nisip, pietriș, materiale de construcții, gunoi** → Polietilenă. Nu este pentru păstrarea legumelor.
- **Volume mari** → Big bags.
- **Paleți** → Folie stretch.

Pentru aproximativ 25 kg de cartofi: rafie 50x80 (20–30 kg). Pentru un sac aerisit: plasă 52x72 (aprox. 35 kg).

## 3. Capacități și stoc

- Polipropilenă: 50x80 (20–30 kg), 50x90 (aprox. 35 kg), 50x100 (aprox. 40 kg), 55x100 (45–50 kg), 55x105 (aprox. 50 kg), 60x110 (aprox. 60 kg). Mărimile 35x65 și 100x150 nu au capacitate publicată.
- Polietilenă: 32x62 (18–20 kg), 35x65 (20–22 kg), 38x68 (22–25 kg), 43x70 (aprox. 25 kg), 50x80 la 80 de microni (aprox. 25 kg), 50x80 la 120 de microni (până la 30 kg), 50x92 (30–40 kg).
- Big bags: 90x90x90 și 90x90x110 țin aprox. 500 kg. 90x90x160 și 75x110x240 țin aprox. 1 tonă. Sacul de 75x110x240 are tub de încărcare și tub de descărcare.
- Capacitățile sunt aproximative.
- Câmpul `outOfStock` spune că produsul este epuizat momentan.

## 4. Instrumente WebMCP

Dacă browserul are WebMCP, folosește instrumentele `list_categories`, `get_category`, `search_products`, `get_product`, `recommend_sack` și `get_contact`. `recommend_sack` primește `weightKg` și, opțional, `use` (`legume`, `cereale`, `constructii`). Fără WebMCP, folosește `product-index.json` cu `curl` sau `fetch`.

## 5. Răspunde

Precizează: tipul sacului, dimensiunile, capacitatea, stocul și linkul paginii produsului.

Preț: folosește numai câmpurile `price` și `priceFormatted` din `product-index.json`. Când `price` este `null`, prețul este la cerere: clientul sună la 069 149 730. Nu inventa și nu estima prețuri. Prețul angro se discută individual.
