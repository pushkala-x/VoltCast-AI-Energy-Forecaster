import { EnergyData, FeatureImportance } from "./types";
import { subHours, format } from "date-fns";

// Generate 48 hours of historical data
export const INITIAL_DATA: EnergyData[] = Array.from({ length: 48 }, (_, i) => {
  const date = subHours(new Date(), 47 - i);
  const hour = date.getHours();
  // Simulate daily pattern: higher in morning/evening, lower at night
  const base = 35000;
  const variance = Math.sin((hour - 6) * (Math.PI / 12)) * 8000;
  const noise = Math.random() * 1000;
  
  return {
    timestamp: format(date, "yyyy-MM-dd HH:00"),
    consumption: Math.round(base + variance + noise),
  };
});

export const FEATURE_IMPORTANCE: FeatureImportance[] = [
  { name: "Lag 24h", value: 0.45 },
  { name: "Hour of Day", value: 0.25 },
  { name: "Lag 168h", value: 0.15 },
  { name: "Is Weekend", value: 0.08 },
  { name: "Month", value: 0.04 },
  { name: "Rolling Mean", value: 0.03 },
];
