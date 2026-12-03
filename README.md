# Campus Opportunity Hub

A responsive student opportunity dashboard built with React, Vite, React Router and browser `localStorage`. It uses realistic India-focused sample listings and generates their deadlines relative to the day the app is opened.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm create vite@latest campus-opportunity-hub -- --template react
cd campus-opportunity-hub
# Replace the generated files with the files in this project
npm install
npm run dev
```

To build and preview a production bundle:

```bash
npm run build
npm run preview
```

## Features

- Home dashboard with editable profile, recommendations, reminders, attention queue, deadlines and application pipeline.
- Discover page with global search, type and interest filters, year eligibility, closed-listing toggle and sorting.
- Opportunity detail panel with eligibility guidance, deadline urgency, rewards and document requirements.
- Tracker stages: Saved, Preparing, Applied, Awaiting result, Selected and Not selected.
- Per-opportunity reminders, document checklist and notes.
- Add and delete custom opportunity listings.
- Light, dark and system theme preferences.
- Responsive layouts, semantic landmarks, labelled controls, keyboard-focus styles and an Escape-friendly mobile detail close control.

## Why tracking is more useful than bookmarking

A bookmark only records that an opportunity looked interesting. Status shows the next stage of the application, reminders make deadlines actionable, document checklists reduce last-minute preparation, and notes keep application-specific details in one place. Together they turn discovery into a manageable application pipeline.

## Why recommendations use interests and year

Interest matches surface relevant roles and events instead of simply showing the newest listings. Year eligibility is equally important: an exciting internship can still be unsuitable if it only accepts final-year students. The score therefore rewards each matching interest, adds a year-match bonus, penalises year mismatches, gives a small boost to near deadlines, and heavily demotes closed listings.

## Data and privacy

Profile, tracker entries, custom listings, dismissed alerts and theme choice are stored locally in this browser. No account or backend is required. Data does not sync across browsers or devices. Clearing site storage removes the saved demo data.

## Project structure

```text
src/
  components/   Navbar, ProfileCard, OpportunityCard, DetailPanel,
                FilterBar, DeadlineList, PipelineBar, AddOpportunityForm, Toast
  context/      AppContext
  data/         opportunities
  hooks/        useLocalStorage
  pages/        Home, Discover, Tracker, Add
  utils/        dates, scoring
  App.jsx
  main.jsx
  styles.css
```

## Before production deployment

This is a complete front-end demo, not a secure multi-user service. A production release should add an authenticated backend, server-side validation, trusted opportunity sources, moderation/reporting, time-zone-aware deadline handling, automated tests, analytics with consent, and accessible dialog focus trapping. Sample listings are illustrative and should be verified with the organiser before applying.
