import { describe, expect, it } from 'vitest';
import { type CompactUsdaTuple, rankLocalFoodHits } from './search';

describe('food search ranking with cuisine packs', () => {
  const customFoods = [
    {
      id: 'cf-1',
      user_id: 'u1',
      name: 'Chicken Breast Custom',
      serving_desc: '100g',
      kcal: 165,
      protein_g: 31,
      carbs_g: 0,
      fat_g: 3.6,
      is_favorite: false,
      updated_at: '2026-01-01T00:00:00Z',
      deleted_at: null,
    },
    {
      id: 'cf-2',
      user_id: 'u1',
      name: 'Chicken Favorite Bowl',
      serving_desc: '1 bowl',
      kcal: 450,
      protein_g: 40,
      carbs_g: 45,
      fat_g: 10,
      is_favorite: true,
      updated_at: '2026-01-01T00:00:00Z',
      deleted_at: null,
    },
  ];

  const usdaRows: CompactUsdaTuple[] = [
    ['1001', 'usda', 'Chicken breast raw', 120, 22.5, 0, 2.6, [['100 g', 100]]],
    ['1002', 'usda', 'Injera teff flatbread', 140, 4, 28, 1, [['100 g', 100]]],
  ];

  it('ranks recents and favorites before custom foods and usda', () => {
    const hits = rankLocalFoodHits('chicken', {
      customFoods,
      recentFoods: [{ name: 'Chicken Stir Fry', kcal: 400, protein_g: 35, carbs_g: 30, fat_g: 12 }],
      enabledCuisinePacks: [],
      usdaRows,
    });
    expect(hits.map((h) => h.source)).toEqual(['recent', 'favorite', 'custom', 'usda']);
  });

  it('excludes Ethiopian pack when disabled and includes it when enabled', () => {
    const offHits = rankLocalFoodHits('shiro', {
      customFoods: [],
      enabledCuisinePacks: [],
      usdaRows,
    });
    expect(offHits.some((h) => h.source === 'cuisine')).toBe(false);

    const onHits = rankLocalFoodHits('shiro', {
      customFoods: [],
      enabledCuisinePacks: ['ethiopian_eritrean'],
      usdaRows,
    });
    expect(onHits.length).toBeGreaterThan(0);
    expect(onHits[0]?.source).toBe('cuisine');
    expect(onHits[0]?.packId).toBe('ethiopian_eritrean');
  });

  it('supports Country -> Region -> Cuisine search and prioritizes preferred cuisines without blocking other foods', async () => {
    const { searchCuisineCatalog } = await import('#lib/foodPresets/cuisines');

    const tigray = searchCuisineCatalog('Tigray');
    expect(tigray[0]?.countryName).toBe('Ethiopia');
    expect(tigray[0]?.regions[0]?.cuisines[0]?.id).toBe('ethiopia:tigray');

    const eritrea = searchCuisineCatalog('Eritrea');
    expect(eritrea[0]?.countryName).toBe('Eritrea');
    expect(eritrea[0]?.regions[0]?.cuisines[0]?.id).toBe('eritrea:eritrean');

    const mixedUsda: CompactUsdaTuple[] = [
      ['10', 'FNDDS', 'White Rice, Cooked', 130, 2.7, 28, 0.3, [['1 cup', 158]]],
      ['11', 'FNDDS', 'Salmon, Atlantic, Raw', 208, 20, 0, 13, [['100 g', 100]]],
    ];
    const prioritized = rankLocalFoodHits('rice', {
      customFoods: [],
      enabledCuisinePacks: [],
      preferredCuisines: ['ethiopia:amhara', 'east_asia:japanese_korean'],
      usdaRows: mixedUsda,
    });
    expect(prioritized.some((h) => h.id === 'usda-10')).toBe(true);

    // Other foods outside selected cuisines remain searchable and loggable
    const nonPreferred = rankLocalFoodHits('salmon', {
      customFoods: [],
      enabledCuisinePacks: [],
      preferredCuisines: ['ethiopia:amhara'],
      usdaRows: mixedUsda,
    });
    expect(nonPreferred.some((h) => h.id === 'usda-11')).toBe(true);
  });
});
