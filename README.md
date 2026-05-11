# Wacht Starter · React Router

A minimal React Router 7 app with [Wacht](https://wacht.dev) authentication wired in.

## What's wired

- `app/root.tsx` — `DeploymentProvider` mounted at the app root
- `app/routes/account.tsx` — protected route using `authenticateRequest()` in the loader, with proper response-header forwarding
- `.env.example` — Wacht keys

## Quick start

```bash
pnpm install
wacht env pull                     # writes .env with a fresh deployment key
pnpm dev
```

Without the Wacht CLI: `cp .env.example .env` and paste the publishable + API keys from https://console.wacht.dev.

Then open http://localhost:5173 and follow the hosted Wacht sign-in flow.

## Use with Wacht Bench

This starter is what `wacht init --starter react-router` clones. After it lands, run:

```bash
wacht init
```

inside the new project to add `.wacht/`, `AGENTS.md`, and the bootstrap guide for editor agents.

## Docs

- [React Router quickstart](https://wacht.dev/docs/sdks/react-router/quickstart)
- [Server auth](https://wacht.dev/docs/sdks/react-router/server-auth)
- [Components](https://wacht.dev/docs/sdks/react-router/components)
