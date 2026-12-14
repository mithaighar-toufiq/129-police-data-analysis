# #129 Police Data Analysis (Intermediate)

Analyse incident patterns: counts by type/month/status, closure rate,
average response time, and auto-generated insights, with filters.

## Features
- Embedded dataset of 480 generated sample incidents
- Filters: incident type, zone, status, month (combined)
- Bar charts by type, month and status; summary stat cards
- Auto insights computed from the filtered slice
- Records table (first 15), empty states

## Run
Open `index.html` in any browser (works from `file://`, fully offline).

## Tech
Vanilla HTML/CSS/JS in one file, inline SVG logo. Sample data generated
with a seeded pseudo-random generator; no storage, no network.

## Honest limits
- **Sample data only — not real police data.** All incidents, zones and
  response times are invented in-page and labelled as sample in the UI.
  Nothing here describes any real place, station, person or case, and the
  numbers must not be cited as real statistics.

Built by MITHAIGHAR TOUFIQ
