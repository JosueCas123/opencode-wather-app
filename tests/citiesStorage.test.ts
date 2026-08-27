import { test, expect } from "bun:test";
import type { City } from "../src/types/City.ts";
import type { State } from "../src/types/State.ts";
import {
  addCityToState,
  removeCityFromState,
  setDefaultInState,
} from "../src/storage/citiesStorage.ts";

function baseState(): State {
  return { defaultCity: null, cities: [], unit: "celsius" };
}

const madrid: City = { name: "Madrid", latitude: 40.4, longitude: -3.7, country: "España" };
const paris: City = { name: "París", latitude: 48.85, longitude: 2.35 };

test("addCityToState agrega la ciudad", () => {
  const next = addCityToState(baseState(), madrid);
  expect(next.cities).toEqual([madrid]);
});

test("addCityToState fija la default si no había", () => {
  const next = addCityToState(baseState(), madrid);
  expect(next.defaultCity).toEqual(madrid);
});

test("addCityToState no toca la default si ya existía", () => {
  const state: State = { defaultCity: madrid, cities: [madrid], unit: "celsius" };
  const next = addCityToState(state, paris);
  expect(next.defaultCity).toEqual(madrid);
  expect(next.cities).toEqual([madrid, paris]);
});

test("addCityToState no muta el estado original", () => {
  const state = baseState();
  addCityToState(state, madrid);
  expect(state.cities).toEqual([]);
  expect(state.defaultCity).toBeNull();
});

test("removeCityFromState elimina la ciudad", () => {
  const state: State = { defaultCity: madrid, cities: [madrid, paris], unit: "celsius" };
  expect(removeCityFromState(state, paris.name).cities).toEqual([madrid]);
  expect(removeCityFromState(state, madrid.name).cities).toEqual([paris]);
});

test("removeCityFromState limpia la default si coincide", () => {
  const state: State = { defaultCity: madrid, cities: [madrid, paris], unit: "celsius" };
  const next = removeCityFromState(state, madrid.name);
  expect(next.defaultCity).toBeNull();
});

test("removeCityFromState conserva la default si no coincide", () => {
  const state: State = { defaultCity: madrid, cities: [madrid, paris], unit: "celsius" };
  const next = removeCityFromState(state, paris.name);
  expect(next.defaultCity).toEqual(madrid);
});

test("setDefaultInState establece la ciudad default", () => {
  const next = setDefaultInState({ ...baseState(), cities: [madrid, paris] }, paris);
  expect(next.defaultCity).toEqual(paris);
});
