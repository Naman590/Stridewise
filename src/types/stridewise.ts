export type ScreenId = 'home' | 'charge' | 'list';

export type FilterKey =
  | 'on_sale'
  | 'chunky_sole'
  | 'suede_upper'
  | 'gum_rubber_sole'
  | 'white_leather'
  | 'flat_rubber_sole'
  | 'camouflage';

export interface FilterOption {
  key: FilterKey;
  label: string;
  group: 'status' | 'sole' | 'material' | 'pattern';
}

export type SegmentId = 'premium' | 'mid_market' | 'mass_market' | 'discount';

export interface PriceSegment {
  id: SegmentId;
  name: string;
  rangeMin: number;
  rangeMax: number;
  typicalPrice: number;
  count: number;
  sharePercent: number;
  retailers: number;
}

export interface RetailerMatch {
  id: string;
  name: string;
  matchingCount: number;
  typicalPrice: number;
  withheldReason?: string;
}

export type SneakerStyleKey =
  | 'white_leather_flat'
  | 'suede_gum_court'
  | 'slate_suede_gum'
  | 'chunky_sole_cream';

export interface SneakerCardItem {
  id: string;
  name: string;
  retailer: string;
  retailerId: string;
  price: number;
  styleKey: SneakerStyleKey;
  upper: 'white_leather' | 'suede';
  sole: 'flat_rubber' | 'gum_rubber' | 'chunky';
  segment: SegmentId;
  isRetroCourt?: boolean;
  onSale?: boolean;
  photoLabel: string;
  imageSrc: string;
}

export type ListScopeId =
  | 'suede_gum'
  | 'white_leather_flat'
  | 'all'
  | 'retro_suede_court'
  | 'segment_premium'
  | 'segment_mid_market'
  | 'segment_mass_market'
  | 'segment_discount'
  | 'retailer_northfield'
  | 'retailer_kerb'
  | 'retailer_halden';

export interface ListScopeMeta {
  id: ListScopeId;
  title: string;
  subtitle: string;
  knownCount: number | null;
  knownSharePercent: number | null;
  knownRetailers: number | null;
  withheldNote?: string;
}

export type MarketStateStatus =
  | 'ok'
  | 'unknown_combined'
  | 'withheld_camouflage'
  | 'no_results';

export interface EvaluatedFilterState {
  status: MarketStateStatus;
  reasonHeading?: string;
  reasonBody?: string;
  matchedPreset?: 'white_leather_flat' | 'suede_gum';
}
