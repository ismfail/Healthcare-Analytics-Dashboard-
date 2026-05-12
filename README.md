# AI-Powered Rehab Operations Dashboard

A portfolio-ready healthcare analytics dashboard for a fictional rehab operations company. It models census, admissions, discharges, payer mix, denied claims, billing lag, and revenue trends across Ohio rehab facilities.

## Features

- Next.js App Router and TypeScript
- Operational KPI cards and chart-style visualizations
- Filters by facility, month, payer, and claim status
- Patient census and claims worklist using realistic mock data
- HIPAA-safe mode that masks patient names
- AI analyst panel for questions such as occupancy drops, billing delays, payer risk, and weekly risks
- Mock Azure SQL schema and seed files in `database/`

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Portfolio Blurb

I built an AI-powered rehab operations dashboard in Next.js and TypeScript to show how a healthcare operations team could monitor census, revenue cycle, payer mix, and claim denials. The app includes facility-level analytics, HIPAA-safe masking, mock Azure SQL schema/seed data, and an AI analyst panel that explains trends from the filtered metrics. I used an AI-native development workflow to turn the job requirements into a realistic internal analytics tool rather than a generic chat wrapper.
