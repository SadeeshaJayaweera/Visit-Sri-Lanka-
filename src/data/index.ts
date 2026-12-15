import provincesJson from '../../data/provinces.json';
import districtsJson from '../../data/districts.json';
import categoriesJson from '../../data/categories.json';
import destinationsJson from '../../data/destinations.json';
import itinerariesJson from '../../data/itineraries.json';
import type { Province, District, Category, Destination, ItinerariesData } from '../types';

export const provinces: Province[] = provincesJson as unknown as Province[];
export const districts: District[] = districtsJson as unknown as District[];
export const categories: Category[] = categoriesJson as unknown as Category[];
export const destinations: Destination[] = destinationsJson as unknown as Destination[];
export const itineraries: ItinerariesData = itinerariesJson as unknown as ItinerariesData;

export function getProvinceBySlug(slug: string): Province | undefined {
  return provinces.find((p) => p.slug === slug || p.id === slug);
}

export function getDistrictBySlug(slug: string): District | undefined {
  return districts.find((d) => d.slug === slug || d.id === slug);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug || d.id === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id || c.slug === id);
}
