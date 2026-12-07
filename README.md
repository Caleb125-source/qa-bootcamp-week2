# QA Bootcamp Week 2: Toolshop test suite

Playwright UI and API tests, plus a Cucumber scenario, for the [Toolshop practice site](https://practicesoftwaretesting.com).

## Setup

You need Node.js 20 or newer (check with `node -v`).

Install dependencies and the Chromium browser:

    npm install
    npx playwright install chromium

Copy `.env.example` to `.env` (in PowerShell, run `Copy-Item .env.example .env`). The supplied settings target the public Toolshop site:

- `BASE_URL` is used by the browser-based UI tests.
- `API_URL` is used by the API tests and the Cucumber scenario.

## Run the tests

Run the seven Playwright tests:

    npm test

Run one Playwright spec, for example:

    npx playwright test tests/cart-api.spec.ts --project=chromium

Run the Cucumber cart scenario separately:

    npm run test:bdd

The Cucumber scenario is an additional check and is not included in the seven-test Playwright count. To inspect Playwright results, run `npx playwright show-report`; traces are retained when a Playwright test fails.

## Test coverage

| File | Type | What it checks |
|---|---|---|
| `tests/home-title.spec.ts` | Playwright UI | The home page title |
| `tests/login.spec.ts` | Playwright UI | Invalid credentials display an error |
| `tests/search.spec.ts` | Playwright UI | Searching for "pliers" returns matching products |
| `tests/search-by-name.spec.ts` | Playwright UI | The same search behavior using the `HomePage` page object |
| `tests/products-api.spec.ts` | Playwright API | `GET /products` succeeds and returns page 1 |
| `tests/cart-api.spec.ts` | Playwright API | A product can be added to a cart and read back with the expected product and quantity; a missing cart returns 404. Created carts are deleted afterward. |
| `features/cart.feature` | Cucumber / Gherkin | A shopper adds two Combination Pliers to an empty cart and verifies the cart contents |

## Project files

| Path | Purpose |
|---|---|
| `playwright.config.ts` | Loads `.env`, configures the UI base URL, Chromium project, reporters, and failure traces |
| `cucumber.json` | Configures feature discovery, TypeScript loading, step definitions, and the pretty formatter |
| `features/step_definitions/cart.steps.ts` | Implements the Cucumber cart scenario steps |
| `features/support/world.ts` | Creates an API client per scenario and deletes its cart during cleanup |
| `pages/home.page.ts` | Encapsulates home page navigation and product search locators/actions |
| `tests/` | Contains the seven Playwright UI and API tests listed above |
| `src/ts-basics/` | Contains TypeScript examples for basic types, functions, objects, aliases, unions, tuples, and optional chaining |
| `src/profile-validator.ts` | Demonstrates optional chaining and nullish coalescing when reading user notification settings |
| `package.json` | Defines dependencies and the `test` and `test:bdd` commands |
| `tsconfig.json` | Enables strict TypeScript checking for the project source and test files |
| `.env.example` | Template for the required site and API URLs |

## TypeScript examples

The examples in `src/ts-basics/` are `firstProgram.ts`, `function.ts`, `object.ts`, `aliases.ts`, `union.ts`, `tuples.ts`, and `optionalchain.ts`.

Run an example or the profile validator with `tsx`:

    npx tsx src/ts-basics/<file name>
    npx tsx src/profile-validator.ts

`tsx` runs the files but does not type-check them. Type-check the project with:

    npx tsc --noEmit
