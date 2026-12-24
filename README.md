# CI/CD testing lab

A small login app with a GitHub Actions pipeline that runs API tests (Newman), UI tests (Selenium/TestNG on Docker Compose), a quality gate and test data masking.

## How to see the results

All runs are in the [Actions tab](../../actions/workflows/ci.yml). Open these two:

| Run | What it shows | Expected result |
|---|---|---|
| CI #1 (push to `main`) | Normal code | Green |
| CI #2 (manual, `break_app` ticked) | Deliberately introduced failure | Red |

The red run is intentional: it proves the quality gate blocks bad code.

## Objectives

| # | Objective | Where to look |
|---|---|---|
| 1 | Triggers on push to `main` and nightly | [`ci.yml`](.github/workflows/ci.yml), `on:` section (nightly at 02:00 Riyadh time) |
| 2 | API tests with JUnit XML report | Run #1 > Artifacts > `api-reports` > `api.xml` |
| 3 | UI tests with Allure HTML report | Run #1 > Artifacts > `allure-report` (see below) |
| 4 | Quality gate: pass rate 95%, coverage 70% | `quality-gate` job: `PASSED` in run #1, `FAILED` in run #2 |
| 5 | Masked test data and PDPL reference | Run #1 > `quality-gate` > `npm run mask`, and [`masking.md`](docs/masking.md) |

Downloading artifacts requires signing in to GitHub. Artifacts expire after a limited time (90 days by default).

## Opening the Allure report

1. Download `allure-report` and unzip it.
2. Open a terminal **inside the unzipped folder**.
3. Run `python -m http.server`.
4. Browse to http://localhost:8000.

Opening `index.html` directly may show "Failed to fetch".

## Running the gate failure yourself

This needs write access to the repository (or your own fork): Actions > CI > Run workflow > tick `break_app`.

## Notes

Coverage is measured from the unit tests on the app code. All customer data is fictitious.