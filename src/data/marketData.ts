import type {
  EvaluatedFilterState,
  FilterKey,
  FilterOption,
  ListScopeId,
  ListScopeMeta,
  PriceSegment,
  RetailerMatch,
  SegmentId,
  SneakerCardItem,
} from '../types/stridewise';
import chunkySoleCreamImg from '../assets/images/chunky_sole_cream_1798133579740.jpg';
import slateSuedeGumImg from '../assets/images/slate_suede_gum_1798133578957.jpg';
import suedeGumCourtImg from '../assets/images/suede_gum_court_1798133578854.jpg';
import whiteLeatherFlatImg from '../assets/images/white_leather_flat_1798133578931.jpg';

export const MARKET_CONTEXT = {
  region: 'UK',
  season: 'Autumn',
  totalSneakers: 2180,
  totalRetailers: 46,
} as const;

export const MAKE_DEFAULT = {
  answer: 'White leather upper, flat rubber sole.',
  count: 386,
  total: 2180,
  sharePercent: 18,
  retailers: 38,
} as const;

export const SUEDE_GUM_SUMMARY = {
  title: 'Suede upper + gum rubber sole',
  count: 164,
  retailers: 27,
} as const;

export const PITCH_SUMMARY = {
  answer: 'Retro suede court sneaker, 6 retailers.',
  totalRetailers: 6,
} as const;

export const PITCH_RETAILERS: RetailerMatch[] = [
  {
    id: 'northfield',
    name: 'Northfield Shoes',
    matchingCount: 23,
    typicalPrice: 96,
  },
  {
    id: 'kerb',
    name: 'Kerb & Co',
    matchingCount: 18,
    typicalPrice: 148,
    withheldReason: 'Fewer than 20 sneakers stocked at this retailer, so summary percentages are withheld.',
  },
  {
    id: 'halden',
    name: 'Halden Sports',
    matchingCount: 15,
    typicalPrice: 62,
    withheldReason: 'Fewer than 20 sneakers stocked at this retailer, so summary percentages are withheld.',
  },
];

// Exact prompt figures:
// Counts sum: 412 + 688 + 803 + 277 = 2,180
// Retailers sum: 9 + 14 + 15 + 8 = 46
export const PRICE_SEGMENTS: PriceSegment[] = [
  {
    id: 'premium',
    name: 'Premium',
    rangeMin: 130,
    rangeMax: 210,
    typicalPrice: 165,
    count: 412,
    sharePercent: 19,
    retailers: 9,
  },
  {
    id: 'mid_market',
    name: 'Mid-market',
    rangeMin: 75,
    rangeMax: 120,
    typicalPrice: 95,
    count: 688,
    sharePercent: 32,
    retailers: 14,
  },
  {
    id: 'mass_market',
    name: 'Mass market',
    rangeMin: 40,
    rangeMax: 70,
    typicalPrice: 55,
    count: 803,
    sharePercent: 37,
    retailers: 15,
  },
  {
    id: 'discount',
    name: 'Discount',
    rangeMin: 24,
    rangeMax: 42,
    typicalPrice: 32,
    count: 277,
    sharePercent: 13,
    retailers: 8,
  },
];

export const FILTER_OPTIONS: FilterOption[] = [
  { key: 'on_sale', label: 'On sale', group: 'status' },
  { key: 'chunky_sole', label: 'Chunky sole', group: 'sole' },
  { key: 'suede_upper', label: 'Suede upper', group: 'material' },
  { key: 'gum_rubber_sole', label: 'Gum rubber sole', group: 'sole' },
  { key: 'white_leather', label: 'White leather', group: 'material' },
  { key: 'flat_rubber_sole', label: 'Flat rubber sole', group: 'sole' },
  { key: 'camouflage', label: 'Camouflage', group: 'pattern' },
];

export const FILTER_LABELS: Record<FilterKey, string> = {
  on_sale: 'On sale',
  chunky_sole: 'Chunky sole',
  suede_upper: 'Suede upper',
  gum_rubber_sole: 'Gum rubber sole',
  white_leather: 'White leather',
  flat_rubber_sole: 'Flat rubber sole',
  camouflage: 'Camouflage',
};

export const IMAGES = {
  whiteLeatherFlat: whiteLeatherFlatImg,
  suedeGumCourt: suedeGumCourtImg,
  slateSuedeGum: slateSuedeGumImg,
  chunkySoleCream: chunkySoleCreamImg,
} as const;

export const SNEAKER_CARDS: SneakerCardItem[] = [
  {
    id: 'sw-01',
    name: 'Sand Suede Court Low',
    retailer: 'Northfield Shoes',
    retailerId: 'northfield',
    price: 96,
    styleKey: 'suede_gum_court',
    upper: 'suede',
    sole: 'gum_rubber',
    segment: 'mid_market',
    isRetroCourt: true,
    photoLabel: 'Sand suede · Gum sole',
    imageSrc: IMAGES.suedeGumCourt,
  },
  {
    id: 'sw-02',
    name: 'Slate Suede Retro Court',
    retailer: 'Kerb & Co',
    retailerId: 'kerb',
    price: 148,
    styleKey: 'slate_suede_gum',
    upper: 'suede',
    sole: 'gum_rubber',
    segment: 'premium',
    isRetroCourt: true,
    photoLabel: 'Slate suede · Gum sole',
    imageSrc: IMAGES.slateSuedeGum,
  },
  {
    id: 'sw-03',
    name: 'Classic Gum Court Trainer',
    retailer: 'Halden Sports',
    retailerId: 'halden',
    price: 62,
    styleKey: 'suede_gum_court',
    upper: 'suede',
    sole: 'gum_rubber',
    segment: 'mass_market',
    isRetroCourt: true,
    photoLabel: 'Sand suede · Gum sole',
    imageSrc: IMAGES.suedeGumCourt,
  },
  {
    id: 'sw-04',
    name: 'Charcoal Terrace Suede',
    retailer: 'Northfield Shoes',
    retailerId: 'northfield',
    price: 105,
    styleKey: 'slate_suede_gum',
    upper: 'suede',
    sole: 'gum_rubber',
    segment: 'mid_market',
    isRetroCourt: true,
    photoLabel: 'Charcoal suede · Gum sole',
    imageSrc: IMAGES.slateSuedeGum,
  },
  {
    id: 'sw-05',
    name: 'Oatmeal Suede Low',
    retailer: 'Kerb & Co',
    retailerId: 'kerb',
    price: 162,
    styleKey: 'suede_gum_court',
    upper: 'suede',
    sole: 'gum_rubber',
    segment: 'premium',
    isRetroCourt: true,
    photoLabel: 'Oatmeal suede · Gum sole',
    imageSrc: IMAGES.suedeGumCourt,
  },
  {
    id: 'sw-06',
    name: 'Everyday Slate Gum',
    retailer: 'Halden Sports',
    retailerId: 'halden',
    price: 58,
    styleKey: 'slate_suede_gum',
    upper: 'suede',
    sole: 'gum_rubber',
    segment: 'mass_market',
    isRetroCourt: true,
    photoLabel: 'Slate suede · Gum sole',
    imageSrc: IMAGES.slateSuedeGum,
  },
  {
    id: 'sw-07',
    name: 'Clean Leather Flat Low',
    retailer: 'Northfield Shoes',
    retailerId: 'northfield',
    price: 92,
    styleKey: 'white_leather_flat',
    upper: 'white_leather',
    sole: 'flat_rubber',
    segment: 'mid_market',
    photoLabel: 'White leather · Flat sole',
    imageSrc: IMAGES.whiteLeatherFlat,
  },
  {
    id: 'sw-08',
    name: 'Studio White Leather',
    retailer: 'Kerb & Co',
    retailerId: 'kerb',
    price: 175,
    styleKey: 'white_leather_flat',
    upper: 'white_leather',
    sole: 'flat_rubber',
    segment: 'premium',
    photoLabel: 'White leather · Flat sole',
    imageSrc: IMAGES.whiteLeatherFlat,
  },
  {
    id: 'sw-09',
    name: 'Core White Cup Trainer',
    retailer: 'Halden Sports',
    retailerId: 'halden',
    price: 54,
    styleKey: 'white_leather_flat',
    upper: 'white_leather',
    sole: 'flat_rubber',
    segment: 'mass_market',
    photoLabel: 'White leather · Flat sole',
    imageSrc: IMAGES.whiteLeatherFlat,
  },
  {
    id: 'sw-10',
    name: 'Essential Flat Court',
    retailer: 'Highland Footwear',
    retailerId: 'discount_other',
    price: 34,
    styleKey: 'white_leather_flat',
    upper: 'white_leather',
    sole: 'flat_rubber',
    segment: 'discount',
    photoLabel: 'White leather · Flat sole',
    imageSrc: IMAGES.whiteLeatherFlat,
  },
  {
    id: 'sw-11',
    name: 'Sculpted Cream Runner',
    retailer: 'Northfield Shoes',
    retailerId: 'northfield',
    price: 112,
    styleKey: 'chunky_sole_cream',
    upper: 'white_leather',
    sole: 'chunky',
    segment: 'mid_market',
    onSale: true,
    photoLabel: 'Cream leather · Chunky sole',
    imageSrc: IMAGES.chunkySoleCream,
  },
  {
    id: 'sw-12',
    name: 'Brushed Suede Gum Cup',
    retailer: 'Alder & West',
    retailerId: 'other_mid',
    price: 88,
    styleKey: 'suede_gum_court',
    upper: 'suede',
    sole: 'gum_rubber',
    segment: 'mid_market',
    isRetroCourt: true,
    photoLabel: 'Sand suede · Gum sole',
    imageSrc: IMAGES.suedeGumCourt,
  },
  {
    id: 'sw-13',
    name: 'Dusk Suede Low Profile',
    retailer: 'Brampton Co',
    retailerId: 'other_mid',
    price: 94,
    styleKey: 'slate_suede_gum',
    upper: 'suede',
    sole: 'gum_rubber',
    segment: 'mid_market',
    isRetroCourt: true,
    photoLabel: 'Slate suede · Gum sole',
    imageSrc: IMAGES.slateSuedeGum,
  },
  {
    id: 'sw-14',
    name: 'Chunky Panel Trainer',
    retailer: 'Kerb & Co',
    retailerId: 'kerb',
    price: 142,
    styleKey: 'chunky_sole_cream',
    upper: 'white_leather',
    sole: 'chunky',
    segment: 'premium',
    onSale: true,
    photoLabel: 'Off-white · Chunky sole',
    imageSrc: IMAGES.chunkySoleCream,
  },
  {
    id: 'sw-15',
    name: 'Value Suede Court',
    retailer: 'Highland Footwear',
    retailerId: 'discount_other',
    price: 38,
    styleKey: 'suede_gum_court',
    upper: 'suede',
    sole: 'gum_rubber',
    segment: 'discount',
    photoLabel: 'Sand suede · Gum sole',
    imageSrc: IMAGES.suedeGumCourt,
  },
  {
    id: 'sw-16',
    name: 'Minimalist White Low',
    retailer: 'Alder & West',
    retailerId: 'other_mid',
    price: 84,
    styleKey: 'white_leather_flat',
    upper: 'white_leather',
    sole: 'flat_rubber',
    segment: 'mid_market',
    photoLabel: 'White leather · Flat sole',
    imageSrc: IMAGES.whiteLeatherFlat,
  },
];

export const LIST_SCOPES: Record<ListScopeId, ListScopeMeta> = {
  suede_gum: {
    id: 'suede_gum',
    title: 'Suede upper + gum rubber sole',
    subtitle: 'UK · Autumn stocked sneakers matching both suede upper and gum rubber sole.',
    knownCount: 164,
    knownSharePercent: null,
    knownRetailers: 27,
  },
  white_leather_flat: {
    id: 'white_leather_flat',
    title: 'White leather upper, flat rubber sole',
    subtitle: 'UK · Autumn stocked sneakers matching both white leather upper and flat rubber sole.',
    knownCount: 386,
    knownSharePercent: 18,
    knownRetailers: 38,
  },
  all: {
    id: 'all',
    title: 'All stocked sneakers',
    subtitle: 'Full UK · Autumn sneaker catalogue across all tracked retailers.',
    knownCount: 2180,
    knownSharePercent: null,
    knownRetailers: 46,
  },
  retro_suede_court: {
    id: 'retro_suede_court',
    title: 'Retro suede court sneakers',
    subtitle: 'Stocked across 6 UK retailers. Top 3 shown on Home: Northfield Shoes (23), Kerb & Co (18), Halden Sports (15).',
    knownCount: null,
    knownSharePercent: null,
    knownRetailers: 6,
    withheldNote: 'Total count across all 6 retailers is not supplied in this brief. Individual top-3 retailer counts are shown on Home.',
  },
  segment_premium: {
    id: 'segment_premium',
    title: 'Premium price segment',
    subtitle: 'Middle half £130–£210 · typical £165.',
    knownCount: 412,
    knownSharePercent: 19,
    knownRetailers: 9,
  },
  segment_mid_market: {
    id: 'segment_mid_market',
    title: 'Mid-market price segment',
    subtitle: 'Middle half £75–£120 · typical £95.',
    knownCount: 688,
    knownSharePercent: 32,
    knownRetailers: 14,
  },
  segment_mass_market: {
    id: 'segment_mass_market',
    title: 'Mass market price segment',
    subtitle: 'Middle half £40–£70 · typical £55.',
    knownCount: 803,
    knownSharePercent: 37,
    knownRetailers: 15,
  },
  segment_discount: {
    id: 'segment_discount',
    title: 'Discount price segment',
    subtitle: 'Middle half £24–£42 · typical £32.',
    knownCount: 277,
    knownSharePercent: 13,
    knownRetailers: 8,
  },
  retailer_northfield: {
    id: 'retailer_northfield',
    title: 'Northfield Shoes — matching retro suede court',
    subtitle: 'Typical stocked price £96.',
    knownCount: 23,
    knownSharePercent: null,
    knownRetailers: 1,
    withheldNote: 'Retailer-level shares are withheld because a single retailer is fewer than 3 retailers.',
  },
  retailer_kerb: {
    id: 'retailer_kerb',
    title: 'Kerb & Co — matching retro suede court',
    subtitle: 'Typical stocked price £148.',
    knownCount: 18,
    knownSharePercent: null,
    knownRetailers: 1,
    withheldNote: 'Summary percentages are withheld: fewer than 20 sneakers and fewer than 3 retailers.',
  },
  retailer_halden: {
    id: 'retailer_halden',
    title: 'Halden Sports — matching retro suede court',
    subtitle: 'Typical stocked price £62.',
    knownCount: 15,
    knownSharePercent: null,
    knownRetailers: 1,
    withheldNote: 'Summary percentages are withheld: fewer than 20 sneakers and fewer than 3 retailers.',
  },
};

export function evaluateFilterState(activeFilters: FilterKey[]): EvaluatedFilterState {
  if (activeFilters.length === 0) {
    return { status: 'ok' };
  }

  // Strict withholding rule: Camouflage has < 20 sneakers
  if (activeFilters.includes('camouflage')) {
    return {
      status: 'withheld_camouflage',
      reasonHeading: 'Camouflage: withheld, fewer than 20 sneakers',
      reasonBody:
        'Stridewise withholds figures based on fewer than 20 sneakers or fewer than 3 retailers so small samples do not mislead.',
    };
  }

  // Mutually exclusive combinations -> honest No results empty state
  const hasConflictingSole =
    (activeFilters.includes('flat_rubber_sole') && activeFilters.includes('chunky_sole')) ||
    (activeFilters.includes('flat_rubber_sole') && activeFilters.includes('gum_rubber_sole')) ||
    (activeFilters.includes('chunky_sole') && activeFilters.includes('gum_rubber_sole'));

  const hasConflictingUpper =
    activeFilters.includes('white_leather') && activeFilters.includes('suede_upper');

  if (hasConflictingSole || hasConflictingUpper) {
    return {
      status: 'no_results',
      reasonHeading: 'No results',
      reasonBody:
        'These filters conflict on a single sneaker profile. Remove one filter or clear all to view stocked sneakers.',
    };
  }

  // Exact known presets
  const isSuedeGumOnly =
    activeFilters.length === 2 &&
    activeFilters.includes('suede_upper') &&
    activeFilters.includes('gum_rubber_sole');
  if (isSuedeGumOnly) {
    return { status: 'ok', matchedPreset: 'suede_gum' };
  }

  const isWhiteLeatherFlatOnly =
    activeFilters.length === 2 &&
    activeFilters.includes('white_leather') &&
    activeFilters.includes('flat_rubber_sole');
  if (isWhiteLeatherFlatOnly) {
    return { status: 'ok', matchedPreset: 'white_leather_flat' };
  }

  // Any other combination (including On sale + Chunky sole):
  // Strict rule: combined figures are unknown, show [count] placeholders. Never invent or zero.
  return {
    status: 'unknown_combined',
    reasonHeading: 'Combined figures are unknown',
    reasonBody:
      'Combined counts for these active filters are not calculated here. Placeholders show [count] instead of zero.',
  };
}

export function matchPriceToSegment(price: number): {
  exact: PriceSegment[];
  nearest: PriceSegment;
  summary: string;
  shortLabel: string;
} {
  const safePrice = Number.isFinite(price) && price > 0 ? Math.round(price) : 90;

  const exact = PRICE_SEGMENTS.filter(
    (s) => safePrice >= s.rangeMin && safePrice <= s.rangeMax
  );

  if (exact.length === 1) {
    const seg = exact[0];
    return {
      exact,
      nearest: seg,
      shortLabel: `Inside ${seg.name.toLowerCase()} middle half`,
      summary: `${seg.name} middle half £${seg.rangeMin} to £${seg.rangeMax}`,
    };
  }

  if (exact.length > 1) {
    const names = exact.map((s) => s.name).join(' and ');
    const nearest = exact.reduce((a, b) =>
      Math.abs(a.typicalPrice - safePrice) <= Math.abs(b.typicalPrice - safePrice) ? a : b
    );
    return {
      exact,
      nearest,
      shortLabel: `Overlaps ${names.toLowerCase()}`,
      summary: `£${safePrice} sits in both ${names} middle halves`,
    };
  }

  // Outside every middle half (e.g., £71–£74, £121–£129, <£24, >£210)
  const nearest = PRICE_SEGMENTS.reduce((a, b) =>
    Math.abs(a.typicalPrice - safePrice) <= Math.abs(b.typicalPrice - safePrice) ? a : b
  );

  if (safePrice > 210) {
    return {
      exact: [],
      nearest: PRICE_SEGMENTS[0],
      shortLabel: 'Above Premium middle half',
      summary: `Above the Premium middle half (£130 to £210)`,
    };
  }

  if (safePrice < 24) {
    return {
      exact: [],
      nearest: PRICE_SEGMENTS[3],
      shortLabel: 'Below Discount middle half',
      summary: `Below the Discount middle half (£24 to £42)`,
    };
  }

  return {
    exact: [],
    nearest,
    shortLabel: 'Between segment middle halves',
    summary: `Sits between segment middle halves (nearest: ${nearest.name}, £${nearest.rangeMin} to £${nearest.rangeMax})`,
  };
}

export function getSegmentScopeId(segmentId: SegmentId): ListScopeId {
  switch (segmentId) {
    case 'premium':
      return 'segment_premium';
    case 'mid_market':
      return 'segment_mid_market';
    case 'mass_market':
      return 'segment_mass_market';
    case 'discount':
      return 'segment_discount';
  }
}

export function formatNumber(value: number): string {
  return value.toLocaleString('en-GB');
}

export function filterExampleCards(
  cards: SneakerCardItem[],
  scopeId: ListScopeId,
  activeFilters: FilterKey[],
  searchQuery: string
): SneakerCardItem[] {
  let result = [...cards];

  switch (scopeId) {
    case 'suede_gum':
      result = result.filter((c) => c.upper === 'suede' && c.sole === 'gum_rubber');
      break;
    case 'white_leather_flat':
      result = result.filter((c) => c.upper === 'white_leather' && c.sole === 'flat_rubber');
      break;
    case 'retro_suede_court':
      result = result.filter((c) => c.isRetroCourt);
      break;
    case 'segment_premium':
      result = result.filter((c) => c.segment === 'premium');
      break;
    case 'segment_mid_market':
      result = result.filter((c) => c.segment === 'mid_market');
      break;
    case 'segment_mass_market':
      result = result.filter((c) => c.segment === 'mass_market');
      break;
    case 'segment_discount':
      result = result.filter((c) => c.segment === 'discount');
      break;
    case 'retailer_northfield':
      result = result.filter((c) => c.retailerId === 'northfield');
      break;
    case 'retailer_kerb':
      result = result.filter((c) => c.retailerId === 'kerb');
      break;
    case 'retailer_halden':
      result = result.filter((c) => c.retailerId === 'halden');
      break;
    case 'all':
    default:
      break;
  }

  if (activeFilters.includes('on_sale')) {
    result = result.filter((c) => c.onSale);
  }
  if (activeFilters.includes('chunky_sole')) {
    result = result.filter((c) => c.sole === 'chunky');
  }
  if (activeFilters.includes('suede_upper')) {
    result = result.filter((c) => c.upper === 'suede');
  }
  if (activeFilters.includes('gum_rubber_sole')) {
    result = result.filter((c) => c.sole === 'gum_rubber');
  }
  if (activeFilters.includes('white_leather')) {
    result = result.filter((c) => c.upper === 'white_leather');
  }
  if (activeFilters.includes('flat_rubber_sole')) {
    result = result.filter((c) => c.sole === 'flat_rubber');
  }

  const trimmed = searchQuery.trim().toLowerCase();
  if (trimmed.length > 0) {
    result = result.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.retailer.toLowerCase().includes(trimmed) ||
        c.photoLabel.toLowerCase().includes(trimmed)
    );
  }

  return result;
}
