import { afterEach, test, expect, mock } from "bun:test";
import { geocode } from "../../src/api/geocoding.ts";

function jsonResponse(body: unknown, ok = true) {
  return {
    ok,
    status: ok ? 200 : 404,
    json: async () => body,
  } as Response;
}

afterEach(() => {
  mock.restore();
});

test("geocode arma la URL correcta y devuelve la ciudad", async () => {
  const urlMock = mock((_url: string) =>
    jsonResponse({ results: [{ name: "Ottawa", latitude: 45.41, longitude: -75.7, country: "Canadá" }] }),
  );
  // @ts-expect-error sobreescribimos el fetch global para el test
  globalThis.fetch = urlMock;

  const city = await geocode("ottawa ñ");
  expect(urlMock).toHaveBeenCalled();
  const url = urlMock.mock.calls[0]![0];
  expect(url).toContain("name=ottawa%20%C3%B1");
  expect(url).toContain("&count=1&language=es&format=json");
  expect(city).toEqual({ name: "Ottawa", latitude: 45.41, longitude: -75.7, country: "Canadá" });
});

test("geocode devuelve null cuando no hay resultados", async () => {
  // @ts-expect-error
  globalThis.fetch = mock(() => jsonResponse({}));
  expect(await geocode("ciudad inexistente")).toBeNull();
});

test("geocode devuelve null cuando results está vacío", async () => {
  // @ts-expect-error
  globalThis.fetch = mock(() => jsonResponse({ results: [] }));
  expect(await geocode("nada")).toBeNull();
});

test("geocode lanza error si la respuesta no es ok", async () => {
  // @ts-expect-error
  globalThis.fetch = mock(() => jsonResponse({}, false));
  expect(geocode("madrid")).rejects.toThrow("geocodificación respondió 404");
});
