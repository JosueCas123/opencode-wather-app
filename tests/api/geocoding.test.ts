import { afterEach, expect, mock, test } from "bun:test";
import { geocode } from "../../src/api/geocoding.ts";

const calls: string[] = [];
let nextResponse: Response = jsonResponse({ results: [] });
let nextError: Error | null = null;

const fetchMock = mock(async (input: string | URL) => {
  calls.push(String(input));
  if (nextError) throw nextError;
  return nextResponse;
});

globalThis.fetch = fetchMock as unknown as typeof fetch;

afterEach(() => {
  calls.length = 0;
  nextResponse = jsonResponse({ results: [] });
  nextError = null;
});

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

test("devuelve la primera ciudad de los resultados", async () => {
  nextResponse = jsonResponse({
    results: [
      { name: "Madrid", latitude: 40.42, longitude: -3.7, country: "España" },
    ],
  });

  const city = await geocode("Madrid");
  expect(city).toEqual({
    name: "Madrid",
    latitude: 40.42,
    longitude: -3.7,
    country: "España",
  });
  expect(calls[0]).toContain("name=Madrid");
  expect(calls[0]).toContain("count=1");
  expect(calls[0]).toContain("language=es");
});

test("devuelve null si no hay resultados", async () => {
  nextResponse = jsonResponse({ results: [] });
  await expect(geocode("Atlantis")).resolves.toBeNull();
});

test("deja el país indefinido cuando no viene en el resultado", async () => {
  nextResponse = jsonResponse({
    results: [{ name: "París", latitude: 48.86, longitude: 2.35 }],
  });

  const city = await geocode("París");
  expect(city?.country).toBeUndefined();
});

test("lanza error cuando el servicio responde mal", async () => {
  nextResponse = jsonResponse({}, 500);
  await expect(geocode("Madrid")).rejects.toThrow(
    "El servicio de geocodificación respondió 500",
  );
});

test("lanza error cuando falla la red", async () => {
  nextError = new TypeError("fetch failed");
  await expect(geocode("Madrid")).rejects.toThrow("fetch failed");
});