import { afterEach, expect, mock, test } from "bun:test";

const questionMock = mock(async (question: string) => answers.shift() ?? "");
const closeMock = mock(() => {});

let answers: string[] = [];
const logMock = mock((...args: unknown[]) => {});
const originalLog = console.log;

mock.module("node:readline/promises", () => ({
  createInterface: () => ({
    question: questionMock,
    close: closeMock,
  }),
}));

const { ask, closePrompt, confirm, pickCity, toggleAsk } = await import(
  "../../src/presentation/input.ts"
);

const state = {
  defaultCity: {
    name: "Madrid",
    latitude: 40.42,
    longitude: -3.7,
  },
  cities: [
    { name: "Madrid", latitude: 40.42, longitude: -3.7 },
    { name: "París", latitude: 48.86, longitude: 2.35 },
  ],
  unit: "celsius" as const,
};

afterEach(() => {
  answers = [];
  console.log = originalLog;
});

test("ask recorta el espacio de la respuesta", async () => {
  answers = ["  Madrid  "];
  const value = await ask("Nombre: ");
  expect(value).toBe("Madrid");
  expect(questionMock).toHaveBeenCalledWith("Nombre: ");
});

test("confirm acepta s, y, si y yes", async () => {
  for (const input of ["s", "y", "si", "yes", "SI"]) {
    answers = [input];
    await expect(confirm("¿Proceder?")).resolves.toBe(true);
  }
});

test("confirm rechaza el resto de respuestas", async () => {
  for (const input of ["n", "no", "cancelar", ""]) {
    answers = [input];
    await expect(confirm("¿Proceder?")).resolves.toBe(false);
  }
});

test("toggleAsk devuelve la primera opción por defecto", async () => {
  answers = ["1"];
  await expect(toggleAsk("¿Cuál?", ["°C", "°F"])).resolves.toBe("°C");
  answers = ["gato"];
  await expect(toggleAsk("¿Cuál?", ["°C", "°F"])).resolves.toBe("°C");
});

test("toggleAsk devuelve la segunda opción con 2", async () => {
  answers = ["2"];
  await expect(toggleAsk("¿Cuál?", ["°C", "°F"])).resolves.toBe("°F");
});

test("pickCity devuelve null y avisa sin ciudades guardadas", async () => {
  console.log = logMock as typeof console.log;
  answers = [];
  const city = await pickCity({ ...state, cities: [] }, "Eliminar ciudad");
  expect(city).toBeNull();
  expect(logMock).toHaveBeenCalledWith(
    expect.stringContaining("No hay ciudades guardadas"),
  );
});

test("pickCity devuelve la ciudad elegida por número", async () => {
  answers = ["2"];
  const city = await pickCity(state, "Eliminar ciudad");
  expect(city).toEqual({ name: "París", latitude: 48.86, longitude: 2.35 });
});

test("pickCity devuelve null si se cancela con 0", async () => {
  answers = ["0"];
  const city = await pickCity(state, "Eliminar ciudad");
  expect(city).toBeNull();
});

test("pickCity devuelve null y avisa si el número es inválido", async () => {
  console.log = logMock as typeof console.log;
  answers = ["9"];
  const city = await pickCity(state, "Eliminar ciudad");
  expect(city).toBeNull();
  expect(logMock).toHaveBeenCalledWith(expect.stringContaining("Opción inválida."));
});

test("closePrompt cierra la interfaz readline", () => {
  closePrompt();
  expect(closeMock).toHaveBeenCalled();
});