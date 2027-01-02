import type { CuisinePackId } from './packs';

export interface CuisineOption {
  id: string;
  name: string;
  description: string;
  countryCode: string;
  countryName: string;
  regionName: string;
  keywords: string[];
  packId?: CuisinePackId;
}

export interface CuisineRegionGroup {
  regionName: string;
  cuisines: CuisineOption[];
}

export interface CuisineCountryGroup {
  countryCode: string;
  countryName: string;
  regions: CuisineRegionGroup[];
}

export const CUISINE_CATALOG: CuisineCountryGroup[] = [
  {
    countryCode: 'ET',
    countryName: 'Ethiopia',
    regions: [
      {
        regionName: 'Northern Highlands',
        cuisines: [
          {
            id: 'ethiopia:amhara',
            name: 'Amhara Cuisine',
            description: 'Injera, shiro, misir wat, key wat, doro wat, gomen',
            countryCode: 'ET',
            countryName: 'Ethiopia',
            regionName: 'Northern Highlands',
            keywords: ['injera', 'shiro', 'misir', 'doro', 'key wat', 'gomen', 'teff', 'niter kibbeh'],
            packId: 'ethiopian_eritrean',
          },
          {
            id: 'ethiopia:tigray',
            name: 'Tigrayan Cuisine',
            description: 'Tsebhi, injera, tihlo, hilbet, kitcha',
            countryCode: 'ET',
            countryName: 'Ethiopia',
            regionName: 'Northern Highlands',
            keywords: ['injera', 'tsebhi', 'tihlo', 'hilbet', 'kitcha', 'shiro', 'teff'],
            packId: 'ethiopian_eritrean',
          },
        ],
      },
      {
        regionName: 'Central & Oromia',
        cuisines: [
          {
            id: 'ethiopia:oromia',
            name: 'Oromo Cuisine',
            description: 'Chechebsa, chuko, genfo, marqa, tibs',
            countryCode: 'ET',
            countryName: 'Ethiopia',
            regionName: 'Central & Oromia',
            keywords: ['chechebsa', 'genfo', 'tibs', 'kitfo', 'injera', 'barley'],
            packId: 'ethiopian_eritrean',
          },
          {
            id: 'ethiopia:addis',
            name: 'Addis Ababa / Urban Ethiopian',
            description: 'Beyaynetu, firfir, shekla tibs, shiro, kik alicha',
            countryCode: 'ET',
            countryName: 'Ethiopia',
            regionName: 'Central & Oromia',
            keywords: ['beyaynetu', 'firfir', 'tibs', 'shiro', 'alicha', 'injera', 'lentil'],
            packId: 'ethiopian_eritrean',
          },
        ],
      },
      {
        regionName: 'Southern & Western',
        cuisines: [
          {
            id: 'ethiopia:snnpr',
            name: 'Southern (Gurage, Sidama & Wolaita)',
            description: 'Kitfo, kocho, bulla, gomen, ayib',
            countryCode: 'ET',
            countryName: 'Ethiopia',
            regionName: 'Southern & Western',
            keywords: ['kitfo', 'kocho', 'bulla', 'ayib', 'gomen', 'cheese'],
            packId: 'ethiopian_eritrean',
          },
        ],
      },
      {
        regionName: 'Eastern',
        cuisines: [
          {
            id: 'ethiopia:harari_somali',
            name: 'Harari & Somali-Ethiopian',
            description: 'Bariis, sambusa, hulbat, spiced rice & grilled meats',
            countryCode: 'ET',
            countryName: 'Ethiopia',
            regionName: 'Eastern',
            keywords: ['rice', 'sambusa', 'tibs', 'goat', 'lamb', 'spiced'],
            packId: 'ethiopian_eritrean',
          },
        ],
      },
    ],
  },
  {
    countryCode: 'ER',
    countryName: 'Eritrea',
    regions: [
      {
        regionName: 'Highlands & Red Sea Coast',
        cuisines: [
          {
            id: 'eritrea:eritrean',
            name: 'Eritrean Cuisine',
            description: "Zigni, tsebhi dorho, kitcha fit-fit, shiro, ga'at",
            countryCode: 'ER',
            countryName: 'Eritrea',
            regionName: 'Highlands & Red Sea Coast',
            keywords: ['zigni', 'tsebhi', 'kitcha', 'shiro', 'injera', 'fit-fit', 'lentil'],
            packId: 'ethiopian_eritrean',
          },
        ],
      },
    ],
  },
  {
    countryCode: 'IN',
    countryName: 'India',
    regions: [
      {
        regionName: 'North & South India',
        cuisines: [
          {
            id: 'india:north',
            name: 'North Indian',
            description: 'Dal, roti, paneer, tandoori chicken, basmati rice',
            countryCode: 'IN',
            countryName: 'India',
            regionName: 'North & South India',
            keywords: ['dal', 'lentil', 'roti', 'paneer', 'tandoori', 'basmati', 'chicken', 'curry'],
          },
          {
            id: 'india:south',
            name: 'South Indian',
            description: 'Dosa, idli, sambar, coconut dishes, rice',
            countryCode: 'IN',
            countryName: 'India',
            regionName: 'North & South India',
            keywords: ['dosa', 'idli', 'sambar', 'rice', 'coconut', 'lentil'],
          },
        ],
      },
    ],
  },
  {
    countryCode: 'MX',
    countryName: 'Mexico',
    regions: [
      {
        regionName: 'Central & Northern Mexico',
        cuisines: [
          {
            id: 'mexico:mexican',
            name: 'Mexican Cuisine',
            description: 'Corn tortillas, black beans, carne asada, avocado, salsa',
            countryCode: 'MX',
            countryName: 'Mexico',
            regionName: 'Central & Northern Mexico',
            keywords: ['tortilla', 'beans', 'avocado', 'salsa', 'taco', 'rice', 'chicken'],
          },
        ],
      },
    ],
  },
  {
    countryCode: 'LB',
    countryName: 'Middle East',
    regions: [
      {
        regionName: 'Levant & Arabian Peninsula',
        cuisines: [
          {
            id: 'middle_east:levantine',
            name: 'Levantine & Arabic',
            description: 'Hummus, falafel, shawarma, tahini, pita, grilled meats',
            countryCode: 'LB',
            countryName: 'Middle East',
            regionName: 'Levant & Arabian Peninsula',
            keywords: ['hummus', 'falafel', 'chickpea', 'tahini', 'pita', 'lamb', 'chicken'],
          },
        ],
      },
    ],
  },
  {
    countryCode: 'GR',
    countryName: 'Mediterranean',
    regions: [
      {
        regionName: 'Southern Europe & Aegean',
        cuisines: [
          {
            id: 'mediterranean:mediterranean',
            name: 'Mediterranean',
            description: 'Olive oil, Greek yogurt, grilled fish, legumes, feta',
            countryCode: 'GR',
            countryName: 'Mediterranean',
            regionName: 'Southern Europe & Aegean',
            keywords: ['olive', 'yogurt', 'feta', 'salmon', 'chickpea', 'quinoa', 'lentil'],
          },
        ],
      },
    ],
  },
  {
    countryCode: 'JP',
    countryName: 'East Asia',
    regions: [
      {
        regionName: 'Japan & Korea',
        cuisines: [
          {
            id: 'east_asia:japanese_korean',
            name: 'Japanese & Korean',
            description: 'Rice, salmon, tofu, edamame, kimchi, noodles',
            countryCode: 'JP',
            countryName: 'East Asia',
            regionName: 'Japan & Korea',
            keywords: ['rice', 'salmon', 'tofu', 'edamame', 'noodle', 'soy', 'beef'],
          },
        ],
      },
    ],
  },
];

export const ALL_CUISINES: CuisineOption[] = CUISINE_CATALOG.flatMap((country) =>
  country.regions.flatMap((region) => region.cuisines),
);

export function findCuisineById(id: string): CuisineOption | undefined {
  return ALL_CUISINES.find((c) => c.id === id);
}

export function searchCuisineCatalog(query: string): CuisineCountryGroup[] {
  const q = query.trim().toLowerCase();
  if (!q) return CUISINE_CATALOG;
  const out: CuisineCountryGroup[] = [];
  for (const country of CUISINE_CATALOG) {
    const countryMatches = country.countryName.toLowerCase().includes(q);
    const regions: CuisineRegionGroup[] = [];
    for (const region of country.regions) {
      const regionMatches = region.regionName.toLowerCase().includes(q);
      const cuisines = region.cuisines.filter(
        (c) =>
          countryMatches ||
          regionMatches ||
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.keywords.some((k) => k.toLowerCase().includes(q)),
      );
      if (cuisines.length > 0) {
        regions.push({ regionName: region.regionName, cuisines });
      }
    }
    if (regions.length > 0) {
      out.push({ countryCode: country.countryCode, countryName: country.countryName, regions });
    }
  }
  return out;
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
