export interface EnergyData {
  timestamp: string;
  consumption: number;
  predicted?: number;
  isForecast?: boolean;
}

export interface ForecastResponse {
  forecast: number[];
  error?: string;
}

export interface FeatureImportance {
  name: string;
  value: number;
}
