# formosa-plastics-timeline
A timeline of events from Formosa Plastics 43 years on the Texas Gulf Coast.

Live: https://publichealthwatch.github.io/formosa-plastics-timeline/

## Updating the timeline after editing the Google Sheet

1. Make your edits in the Google Sheet (tab Sheet1). Keep it shared as "Anyone with the link can view".
2. In this repo, open the **Actions** tab and pick **Sync from Google Sheet** on the left.
3. Click **Run workflow**, then the green **Run workflow** button.
4. Wait for the green check (under a minute). The timeline is live about 2 minutes later, on the story page and everywhere it is embedded. Reload the page to see it; browsers can keep the old version for up to 10 minutes.

If nothing in the sheet changed, the run says "No changes" and publishes nothing.

If the run shows a red X, open it to read the message. "SHEET_ID secret is missing" means a repo admin has to add the secret (below). "Is the sheet shared...?" means the sheet's sharing setting changed. For anything else, send the link to the run to Sab.

Notes from the build (for example a clipping link that is not on publichealthwatch.org) show on the run's summary page. The page still publishes; fix those rows and sync again.

You need write access to this repo to see the Run workflow button.

## Setup (repo admin, once)

- Settings, Secrets and variables, Actions, New repository secret: name `SHEET_ID`, value = the part of the sheet's URL between `/d/` and `/edit`. A secret keeps the id out of this public repo; anyone with the id could open the sheet's notes and sources.
- Give each reporter who syncs write access (Settings, Collaborators and teams).

## What is in this repo

- `index.html`, `embed.js`, `fonts/`: the published timeline (GitHub Pages serves `main`).
- `timeline/`: the build code. The sync workflow builds from it. Design and code changes are made in Sab's working copy and copied here by her publish script, so edit the sheet, not these files.
- The sheet's contents, notes and sources are never committed.
