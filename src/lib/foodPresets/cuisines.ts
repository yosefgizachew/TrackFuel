import type { CuisinePackId } from './packs';

export interface CuisineCategory {
  id: string;
  name: string;
  keywords: string[];
  packId?: CuisinePackId;
}

export const CUISINE_CATEGORIES: CuisineCategory[] = [
  {
    id: 'ethiopian_eritrean',
    name: 'Ethiopian & Eritrean',
    keywords: ['injera', 'shiro', 'misir', 'tibs', 'kitfo', 'doro', 'gomen', 'zigni', 'teff'],
    packId: 'ethiopian_eritrean',
  },
  {
    id: 'african',
    name: 'African',
    keywords: ['jollof', 'plantain', 'fufu', 'egusi', 'suya', 'cassava', 'millet', 'sorghum'],
  },
  {
    id: 'latin_american',
    name: 'Latin American',
    keywords: ['tortilla', 'black beans', 'plantain', 'avocado', 'salsa', 'taco', 'arepa', 'quinoa'],
  },
  {
    id: 'middle_eastern',
    name: 'Middle Eastern',
    keywords: ['hummus', 'falafel', 'shawarma', 'tahini', 'pita', 'chickpea', 'lamb'],
  },
  {
    id: 'mediterranean',
    name: 'Mediterranean',
    keywords: ['olive', 'yogurt', 'feta', 'salmon', 'chickpea', 'lentil', 'couscous'],
  },
  {
    id: 'south_asian',
    name: 'South Asian',
    keywords: ['dal', 'lentil', 'roti', 'paneer', 'tandoori', 'basmati', 'curry', 'dosa'],
  },
  {
    id: 'east_asian',
    name: 'East Asian',
    keywords: ['rice', 'tofu', 'edamame', 'noodle', 'salmon', 'soy', 'kimchi'],
  },
  {
    id: 'european',
    name: 'European',
    keywords: ['bread', 'cheese', 'pasta', 'potato', 'oats', 'beef', 'pork'],
  },
  {
    id: 'north_american',
    name: 'North American',
    keywords: ['chicken', 'turkey', 'oatmeal', 'peanut butter', 'burger', 'sweet potato'],
  },
];

export function findCuisineById(id: string): CuisineCategory | undefined {
  return CUISINE_CATEGORIES.find((c) => c.id === id);
}

export function searchCuisineCategories(query: string): CuisineCategory[] {
  const q = query.trim().toLowerCase();
  if (!q) return CUISINE_CATEGORIES;
  return CUISINE_CATEGORIES.filter(
    (c) => c.name.toLowerCase().includes(q) || c.keywords.some((kw) => kw.includes(q)),
  );
}

export function getEnabledPacksFromCuisines(selectedIds: string[]): CuisinePackId[] {
  const packs = new Set<CuisinePackId>();
  for (const id of selectedIds) {
    const opt = findCuisineById(id);
    if (opt?.packId) packs.add(opt.packId);
  }
  return Array.from(packs);
}

export function getCuisineKeywords(selectedIds: string[]): string[] {
  const keywords = new Set<string>();
  for (const id of selectedIds) {
    const opt = findCuisineById(id);
    if (!opt) continue;
    for (const kw of opt.keywords) keywords.add(kw.toLowerCase());
  }
  return Array.from(keywords);
}
