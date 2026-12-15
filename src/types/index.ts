export interface Province {
  id: string;
  name: string;
  slug: string;
  sinhalaName: string;
  tamilName: string;
  capital: string;
  areaKm2: number;
  districts: string[];
  heroImage: string;
  heroImageCredit?: string;
  heroImageLocal?: string;
  shortDescription: string;
  fullDescription: string;
  geographicalInformation: string;
  culturalSignificance: string;
  naturalAttractionsSummary: string;
  suggestedDuration: string;
  bestTimeToVisit: string;
  latitude: number;
  longitude: number;
  highlights: string[];
}

export interface District {
  id: string;
  provinceId: string;
  name: string;
  slug: string;
  capital: string;
  areaKm2: number;
  heroImage: string;
  heroImageCredit?: string;
  heroImageLocal?: string;
  shortDescription: string;
  fullDescription: string;
  geographicalCharacter: string;
  famousDestinations: string[];
  hiddenGems: string[];
  localFood: string[];
  adventureActivities: string[];
  recommendedItineraries: string[];
  latitude: number;
  longitude: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
}

export interface DestinationImage {
  imageUrl: string;
  imageUrlLocal?: string;
  altText: string;
  caption?: string;
  photographer?: string;
  sourceUrl?: string;
  license?: string;
  displayOrder?: number;
}

export interface DestinationSource {
  sourceName: string;
  sourceUrl?: string;
  sourceType?: string;
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  districtId: string;
  provinceId: string;
  category: string;
  categories: string[];
  shortDescription: string;
  fullDescription: string;
  historicalBackground?: string;
  naturalCharacteristics?: string;
  specialFeatures?: string[];
  reasonsToVisit: string[];
  activities: string[];
  bestTimeToVisit: string;
  visitingDuration: string;
  entranceInformation?: string;
  openingHours?: string;
  accessibilityInformation?: string;
  safetyInformation?: string;
  travelTips?: string[];
  latitude: number;
  longitude: number;
  featured?: boolean;
  popular?: boolean;
  hiddenGem?: boolean;
  images: DestinationImage[];
  sources?: DestinationSource[];
  nearbyDestinationIds?: string[];
  coordinates?: { lat: number; lng: number };
}

export interface ItineraryStop {
  day: number;
  title: string;
  destinationSlug?: string;
  description: string;
  activities?: string[];
}

export interface Itinerary {
  id: string;
  title: string;
  slug: string;
  duration: string;
  theme?: string;
  bestSeason?: string;
  description?: string;
  overview?: string;
  tagline?: string;
  heroImage?: string;
  highlights?: string[];
  stops?: ItineraryStop[];
  destinations?: string[];
}

export interface ItinerariesData {
  durationItineraries: Itinerary[];
  themedItineraries: Itinerary[];
}
