import type { City } from "./City.ts";
import type { Unit } from "./Weather.ts";

export interface State {
  defaultCity: City | null;
  cities: City[];
  unit: Unit;
}