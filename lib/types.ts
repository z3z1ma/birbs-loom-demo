export type AnalyticsQuery = {
  latitude: number;
  longitude: number;
  radiusKm: number;
  from: string;
  to: string;
  limit: number;
};

export type BirdOccurrence = {
  key: string;
  scientificName: string;
  commonName: string | null;
  eventDate: string | null;
  year: number | null;
  month: number | null;
  latitude: number | null;
  longitude: number | null;
  country: string | null;
  locality: string | null;
  basisOfRecord: string | null;
  license: string | null;
  datasetKey: string | null;
  sourceUrl: string | null;
  issues: string[];
};

export type MapOccurrence = {
  key: string;
  scientificName: string;
  commonName: string | null;
  eventDate: string | null;
  latitude: number;
  longitude: number;
  basisOfRecord: string | null;
  issues: string[];
};

export type CountDatum = {
  label: string;
  count: number;
};

export type OccurrenceAnalytics = {
  recordsLoaded: number;
  totalMatched: number;
  speciesRichness: number;
  topSpecies: CountDatum[];
  monthlyDistribution: CountDatum[];
  seasonDistribution: CountDatum[];
  basisOfRecord: CountDatum[];
  datasetDistribution: CountDatum[];
  issueDistribution: CountDatum[];
  mapOccurrences: MapOccurrence[];
  recentObservations: BirdOccurrence[];
  partialDataNotes: string[];
  caveats: string[];
};

export type NoaaContext = {
  sourceUrl: string;
  relativeLocation: string | null;
  timeZone: string | null;
  radarStation: string | null;
  sunrise: string | null;
  sunset: string | null;
  forecast: {
    name: string | null;
    startTime: string | null;
    temperature: string | null;
    windSpeed: string | null;
    windDirection: string | null;
    shortForecast: string | null;
  } | null;
  warning: string | null;
};

export type SourceStatus = {
  name: "GBIF" | "NOAA Weather.gov" | "iNaturalist";
  status: "ok" | "warning" | "error" | "planned";
  detail: string;
  url: string;
};

export type AnalyticsResponse = {
  query: AnalyticsQuery;
  generatedAt: string;
  gbif: OccurrenceAnalytics | null;
  noaa: NoaaContext | null;
  sources: SourceStatus[];
  warnings: string[];
};
