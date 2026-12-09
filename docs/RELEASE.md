# Release guide (demo deployment)

This prototype is a static, frontend-only demo with synthetic data. There is no server, database, account system or secret. An outage means the demo is temporarily unavailable; no user data can be lost on the server side.

## Where and for whom

- Audience: course participants and people viewing the prototype demo.
- Hosting: any static host serving `dist/` (planned: Vercel). Build command `npm run build`, output directory `dist`, Node.js 24 (see `.nvmrc`).
- Optional analytics: set `VITE_POSTHOG_KEY` (PostHog project API key, public by design) and `VITE_POSTHOG_HOST` (for example `https://eu.i.posthog.com`) for Production. Without them the app runs without analytics. Do not add other secrets to the frontend.
- Release only a commit whose `./scripts/verify` passed.

## Smoke checklist after publishing

Open the deployed address (desktop and a phone-width window) and confirm:

1. The home page loads over HTTPS with no error banner, and the footer shows "Zgłoś problem".
2. Open a direct link such as `/#/oferty` after a hard refresh; the offer list appears.
3. Select a candidate persona (for example Anna), open an offer, start and submit an application.
4. Switch to an employer persona and record a decision on that application.
5. Reload the page; the application and decision are still there.
6. In the browser developer console there are no red errors and no requests to other domains.

## Rollback

The previous working version is a previous commit.

1. In the hosting dashboard open the deployments list and choose the last deployment that passed the smoke checklist.
2. Promote or redeploy it (on Vercel: "Promote to Production" / "Instant Rollback").
3. Re-run the smoke checklist.

Visitors' saved scenarios live in their own browsers, so a rollback never changes their data. If a release changed the saved-data format, users can use Settings → reset or import an exported file.

## Recovery plan

1. Owner notices the problem (visitor report or own check) and opens the hosting dashboard.
2. If the latest release is the cause, roll back as above.
3. If the host itself is down, wait for the provider status page; the demo has no data to restore.
4. Confirm recovery with the smoke checklist and note what happened in a GitHub issue.

## Owner and reporting

- Owner and responder: the repository owner (the account that owns the GitHub repository).
- Users report problems through GitHub Issues: https://github.com/mielnickijanusz-zabka/doroboty-ai/issues (linked from the app footer).

## How errors are noticed

There is no error-reporting service by design: the demo has no backend and must not log private text.

- Before each release `./scripts/verify` must pass (unit tests, build, browser journeys, accessibility checks).
- After publishing, the owner runs the smoke checklist and checks the host's deployment status and build logs.
- Visitors report problems through the footer link. The owner checks open issues at least once a day while the demo is in use.
