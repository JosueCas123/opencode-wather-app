# AGENTS.md

## Overview

Single-package Bun + TypeScript app: a weather CLI (city lookup, default city, saved cities) that talks to the free OpenMeteo APIs and compiles to a binary. The entrypoint is `src/index.ts`; modules live under `src/` organized by layer:

- `src/actions/` — user actions (getWeather, addCity, removeCity, setDefaultCity, toggleUnit, listCities)
- `src/api/` — OpenMeteo integration (geocoding + weather)
- `src/presentation/` — console/CLI interaction (menu, input, output)
- `src/storage/` — persistence of cities and settings
- `src/types/` — shared TypeScript types
- `src/utils/` — helpers, constants and colors

New features are added as an action under `src/actions/` and registered in `MENU_OPTIONS` (`src/presentation/menu.ts`). The menu/UX described in `README.MD` is implemented across these modules.

## Commands

- Run the app: `bun run src/index.ts`
- Install deps: `bun install`
- Run tests: `bun test --parallel` (`--parallel` implies `--isolate`: each test file gets a fresh module registry, which keeps `mock.module` and module imports isolated between test files). Tests live under `tests/` mirroring the `src/` layout.
- No build/lint/typecheck scripts are defined in `package.json` beyond testing. For typechecking use `bunx tsc --noEmit`.

Use `bun` (never `npm`/`node`) — the project uses `bun.lock`.

## Conventions

- TypeScript style follows the default `bun init` `tsconfig.json`: strict mode, `verbatimModuleSyntax`, `allowImportingTsExtensions`, `module: Preserve`. Imports must use explicit `.ts` extensions, and `verbatimModuleSyntax` requires `import type` for type-only imports.
- When creating the release binary, use `bun build --compile src/index.ts --outfile <name>` (produces a standalone executable; outputs matching `.gitignore`'s `out`/`dist` are ignored).
- Persisted state (default city, saved cities, °C/°F unit) lives in `~/.weather-cli/state.json` (`os.homedir()`); no project-local storage.

## Gotchas

- The README is named `README.MD` (uppercase extension) and is written in Spanish — globbing for `README.md` (lowercase) won't match it. It specifies the intended UX (menu options, °C setting) and the two-step API flow (geocoding → forecast).
- `tsconfig.json` contains `//` comments, which TypeScript accepts but strict JSON tooling does not; don't use comments in `package.json`.
- API flow: step 1 `https://geocoding-api.open-meteo.com/v1/search?name=<city>&count=1&language=es&format=json`, then step 2 `https://api.open-meteo.com/v1/forecast?latitude=...&longitude=...&current=temperature_2m`.