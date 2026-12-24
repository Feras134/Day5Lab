# QA lab: GitHub Actions + Newman + Selenium/TestNG

## Run it
1. Create an empty GitHub repository.
2. Upload everything in this folder, including the hidden `.github` folder, to the `main` branch.
3. Open the Actions tab. The push starts the pipeline.

## What to show for each objective
| # | Show |
|---|---|
| 1 | `.github/workflows/ci.yml`: push to main + nightly cron |
| 2 | `api-reports` artifact containing `api.xml` (JUnit) |
| 3 | `allure-report` artifact |
| 4 | A green run, then Actions > CI > Run workflow > tick `break_app`: the gate fails |
| 5 | `docs/masking.md` and the `npm run mask` output in the gate job |

To open the Allure report, unzip it and run `python -m http.server` inside the folder,
then browse to http://localhost:8000 (double-clicking index.html shows a blank page).

Coverage is measured from the unit tests on the app code.
