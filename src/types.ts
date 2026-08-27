export interface City {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export type Unit = "celsius" | "fahrenheit";

export interface State {
  defaultCity: City | null;
  cities: City[];
  unit: Unit;
}