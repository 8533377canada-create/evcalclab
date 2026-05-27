import evModelsRaw from '@data/ev-models.json';
import citiesRaw from '@data/cities.json';
import networksRaw from '@data/networks.json';
import guidesRaw from '@data/guides.json';

export interface EvModel {
  make: string;
  model: string;
  year: number;
  trim: string;
  battery_kwh: number;
  epa_range_mi: number;
  mi_per_kWh: number;
  dc_fast_kw: number;
  ac_kw: number;
  msrp_base: number;
}

export interface City {
  city: string;
  state: string;
  country?: 'US' | 'CA';
  population: number;
  electricity_rate: number;
  gas_price: number;
}

export const CA_AVG_ELECTRICITY_RATE = 0.088; // USD/kWh, ~$0.12 CAD/kWh weighted
export const CA_AVG_GAS_PRICE = 4.42; // USD/gal, ~$1.60 CAD/L
export const CAD_USD_RATE = 0.73; // Approximate 2026 rate

export function cityCountry(c: City): 'US' | 'CA' {
  return c.country || 'US';
}

export function localAvgElec(c: City): number {
  return cityCountry(c) === 'CA' ? CA_AVG_ELECTRICITY_RATE : US_AVG_ELECTRICITY_RATE;
}

export function localAvgGas(c: City): number {
  return cityCountry(c) === 'CA' ? CA_AVG_GAS_PRICE : US_AVG_GAS_PRICE;
}

export function provinceName(abbr: string): string {
  const map: Record<string, string> = {
    ON: 'Ontario', QC: 'Quebec', BC: 'British Columbia', AB: 'Alberta',
    MB: 'Manitoba', SK: 'Saskatchewan', NS: 'Nova Scotia', NB: 'New Brunswick',
    NL: 'Newfoundland and Labrador', PE: 'Prince Edward Island',
  };
  return map[abbr] || abbr;
}

export interface Network {
  name: string;
  slug: string;
  station_count: number;
  peak_kw: number;
  pricing_model: string;
  member_rate: number;
  non_member_rate: number;
  compatibility: string;
}

export interface Guide {
  slug: string;
  title: string;
  description?: string;
  body?: string;
  content?: string;
  markdown?: string;
  category?: string;
  word_count?: number;
}

export const evModels = evModelsRaw as EvModel[];
export const cities = citiesRaw as City[];
export const networks = networksRaw as Network[];
export const guides = guidesRaw as Guide[];

export function slugifyModel(m: EvModel): string {
  return [m.make, m.model, m.year, m.trim]
    .join(' ')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function slugifyCity(c: City): string {
  return `${c.city}-${c.state}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function modelTitle(m: EvModel): string {
  return `${m.year} ${m.make} ${m.model}${m.trim ? ' ' + m.trim : ''}`;
}

export function findRelatedModels(m: EvModel, count: number = 3): EvModel[] {
  const targetBattery = m.battery_kwh;
  const targetSlug = slugifyModel(m);
  return evModels
    .filter((x) => slugifyModel(x) !== targetSlug)
    .map((x) => ({ x, diff: Math.abs(x.battery_kwh - targetBattery) }))
    .sort((a, b) => a.diff - b.diff)
    .slice(0, count)
    .map((x) => x.x);
}

export const US_AVG_ELECTRICITY_RATE = 0.16; // $/kWh — EIA US residential avg
export const US_AVG_GAS_PRICE = 3.45; // $/gal — EIA US weekly retail avg
export const US_AVG_MPG = 25; // typical ICE benchmark
export const US_AVG_ANNUAL_MILES = 12000;
export const DC_FAST_RATE = 0.43; // $/kWh — public DC fast charging avg

export function formatMoney(n: number, decimals: number = 2): string {
  return n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatNumber(n: number, decimals: number = 0): string {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
