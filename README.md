# Miro License Portal (ServiceNow-style demo)

A lightweight Next.js demo showing how Miro license requests can be routed to regional Territory Managers for approval.

## Routes

**User portal** (request only)

- `/` and `/request` — Submit a license request

**Admin portal** (Territory Manager)

- `/status` — View all requests and their status
- `/admin` — Approve or reject pending requests

Data is stored in `localStorage` (client-only, no backend).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo flow

1. Open `/request` in one tab — submit a license request as an employee.
2. Open `/admin` in another tab — Approve or Reject pending items.
3. Check `/status` in the admin tab to see updated badges.
