# AGENTS.md

## Overview

Single-package Bun + TypeScript app: a weather CLI (city lookup, default city, saved cities) that talks to the free OpenMeteo APIs and will be compiled to a binary. `index.ts` is currently just a "Hello via Bun!" stub — the menu/features described in `README.MD` are not implemented yet.

## Commands

- Run the app: `bun run index.ts`
- Install deps: `bun install`
- Run tests: `bun test` (no tests exist yet; no test runner configured beyond Bun's built-in)
- No build/lint/typecheck scripts are defined in `package.json`. For typechecking use `bunx tsc --noEmit`.

Use `bun` (never `npm`/`node`) — the project uses `bun.lock`.

## Conventions

- TypeScript style follows the default `bun init` `tsconfig.json`: strict mode, `verbatimModuleSyntax`, `allowImportingTsExtensions`, `module: Preserve`. Imports must use explicit `.ts` extensions, and `verbatimModuleSyntax` requires `import type` for type-only imports.
- When creating the release binary, use `bun build --compile <entry> --outfile <name>` (produces a standalone executable; outputs matching `.gitignore`'s `out`/`dist` are ignored).

## Gotchas

- The README is named `README.MD` (uppercase extension) and is written in Spanish — globbing for `README.md` (lowercase) won't match it. It specifies the intended UX (menu options, °C setting) and the two-step API flow (geocoding → forecast).
- `tsconfig.json` contains `//` comments, which TypeScript accepts but strict JSON tooling does not; don't use comments in `package.json`.
- API flow: step 1 `https://geocoding-api.open-meteo.com/v1/search?name=<city>&count=1&language=es&format=json`, then step 2 `https://api.open-meteo.com/v1/forecast?latitude=...&longitude=...&current=temperature_2m`.