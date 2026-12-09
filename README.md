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
Playwright UI and API tests for the [Toolshop practice site](https://practicesoftwaretesting.com), built up over Week 2, Day 6 to Day 10.

To set up and run the suite, see [Run the tests](#run-the-tests) at the end.

## Day 6 (Monday): TypeScript basics

One file per topic, in `src/ts-basics/`:

- `firstProgram.ts` - type annotations and type inference
- `function.ts` - typed parameters, return types, default and optional parameters
- `object.ts` - object types, `readonly` and optional properties
- `aliases.ts` - type aliases for reusable object shapes
- `union.ts` - union types and narrowing with `typeof`
- `tuples.ts` - fixed-length typed arrays and destructuring
- `optionalchain.ts` - optional chaining (`?.`) and nullish coalescing (`??`)

`src/profile-validator.ts` uses `?.` and `??` to safely read a user's notification setting when `settings` or `notifications` may be missing.

Run a file, or type-check the whole project:

    npx tsx src/ts-basics/<file name>
    npx tsx src/profile-validator.ts
    npx tsc --noEmit

## Day 7 (Tuesday): first Playwright UI tests

| File | Type | What it checks |
|---|---|---|
| `tests/home-title.spec.ts` | UI | The home page has the right title |
| `tests/login.spec.ts` | UI | A wrong email and password shows an error |
| `tests/search.spec.ts` | UI | Searching for "pliers" only returns pliers |

## Day 8 (Wednesday): page object and first API test

| File | Type | What it checks |
|---|---|---|
| `tests/search-by-name.spec.ts` | UI | Searching for "pliers" only returns pliers, using the `HomePage` page object |
| `tests/products-api.spec.ts` | API | `GET /products` returns 200 and page 1 |

Supporting files:

- `pages/home.page.ts`: the `HomePage` page object. It holds the locators for the search box, search caption and product names, so tests don't need to know how the page is built.

## Day 9 (Thursday): cart API tests, one suite, Cucumber-js

| File | Type | What it checks |
|---|---|---|
| `tests/cart-api.spec.ts` | API | A product added to a new cart shows up in the cart |
| `tests/cart-api.spec.ts` | API | A cart id that doesn't exist returns 404 |
| `features/cart.feature` | BDD (Cucumber-js) | A shopper adds 2 Combination Pliers to an empty cart and the cart holds only them |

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
Every cart a test creates is deleted afterwards, even if the test fails.

Supporting files:

- `playwright.config.ts` and `.env.example`: put all the tests in one suite that runs with `npm test`, reading the site and API addresses from `.env`.
- `features/step_definitions/cart.steps.ts`: connects each Given / When / Then line in `cart.feature` to code.
- `features/support/world.ts`: gives each scenario its own state, and deletes the scenario's cart afterwards.

## Day 10 (Friday): top two test cases, automated

The two cases chosen as "automate now" from my Week 1 Toolshop test cases, plus C5, named by case ID.

**C1 and C4 are the graded pair** for the Day 10 brief. C5 is a bonus beyond the brief: it lives in the same file as C4 because it tests the same cart API, but it isn't one of the two graded cases.

| File | Type | What it checks |
|---|---|---|
| `tests/c1-search-by-name.spec.ts` | UI | **C1 Search by name:** searching for "pliers" shows exactly 4 results, all pliers, and removes the other products |
| `tests/c4-add-to-cart.spec.ts` | API | **C4 Add to cart:** the cart holds exactly the product and quantity added |
| `tests/c4-add-to-cart.spec.ts` | API | **C5 Unknown cart (bonus):** a cart id that doesn't exist returns 404 and `Requested item not found` |

Every check uses `expect`, no test uses a fixed wait, and C4 deletes its cart afterwards, even if the test fails.

`tsx` runs the files but does not type-check them. Type-check the project with:
Supporting files:

- `pages/home.page.ts`: the Day 8 `HomePage` page object, reused by C1.
- `helpers/cart-api.ts`: small cart helpers used by C4 (find a product by name, create, add to and delete a cart). Each one checks its own status code. It also exports `API_URL`, and stops with a clear message if `.env` doesn't set it. `cleanUpCart` is the `afterEach` cleanup: if the test has already failed, a failed delete is logged instead of thrown, so the report still shows the original failure.

C1's exact count of 4 depends on the Toolshop seed data on purpose. If a fifth pliers product is ever added, C1 fails and the count needs updating (see the comment in the test).

C1 covers everything `search.spec.ts` (Day 7) and `search-by-name.spec.ts` (Day 8) check, and more. The two older tests stay as earlier deliverables, and can be removed once they're no longer needed.

### Flakiness drill

| File | Type | What it checks |
|---|---|---|
| `tests/drill/save-message.spec.ts` | UI | Clicking Save on the trainer's drill page shows the message "Saved" |

The drill page, `tests/drill/index.html`, shows "Saved" after a random delay of 0 to 1000 ms.

| Version | How the test waits | Result over 20 runs |
|---|---|---|
| Unfixed | A fixed 500 ms wait, then reads the message once with a plain check | 13 passed, 7 failed. Every failure was `Expected: "Saved"`, `Received: ""` |
| Fixed | `expect(locator).toHaveText('Saved')`, which keeps checking until the message appears | 20 passed |

The unfixed lines are kept as comments in the test file, above the fix. To run the drill 20 times:

    npx playwright test tests/drill --repeat-each=20 --reporter=line

## Week 3, Day 11: profile validator in Python

`src/profile_validator.py` is a Python port of the Day 6 `src/profile-validator.ts`. `is_notified(user)` returns a user's `notifications` setting, and `False` when `settings` or `notifications` is missing, without raising an error.

How each part carries over:

| TypeScript | Python | What changes |
|---|---|---|
| `type` aliases with optional `?` fields | `TypedDict` classes with `NotRequired[...]` | Python doesn't check the types when it runs. They only describe the shape |
| An array of object literals | A list of dicts | Keys are quoted strings, and booleans are `True` / `False` |
| `user.settings?.notifications` | `(user.get("settings") or {}).get(...)` | `user["settings"]` raises a `KeyError` on a missing key. `.get()` returns `None` instead |
| `?? false` | `.get("notifications", False)` | Python's `or` falls back on any falsy value, not just a missing one, so the default goes in `.get()` |
| `console.log` with `${}` | `print` with an f-string | The output shows `True` / `False` |

The four test users are the same as in the TypeScript version: notifications on, no `settings`, `settings` without `notifications`, and notifications explicitly off.

You need Python 3.11 or newer (check with `python3 --version`). To run it:

    python3 src/profile_validator.py

Expected output:

    User 1 (amina): notifications = True
    User 2 (brian): notifications = False
    User 3 (chebet): notifications = False
    User 4 (daudi): notifications = False

## Run the tests

You need Node.js 20 or newer (check with `node -v`).

1. Install the dependencies and the browser:

       npm install
       npx playwright install chromium

2. Copy the settings file:

       cp .env.example .env

3. Run the tests:

       npm test

All 11 tests should pass. The defaults in `.env` point at the public Toolshop site, so you don't need to change anything. `.env` holds two settings: `BASE_URL` for the website and `API_URL` for the API, which lives on a different host.

If any tests fail, run `npx playwright show-report` to see what happened, including a trace for each failing test.

To run the Cucumber scenario from Day 9:

    npm run test:bdd
