# Release guide
The target is [pranavgorani/XALVERIQ-BEAUTY-MAKEOVER-STUDIO](https://github.com/pranavgorani/XALVERIQ-BEAUTY-MAKEOVER-STUDIO) on branch main. Verify the origin URL and run the checks in README.md before publishing changes.

Review the diff and checks, then open a PR. Keep .env.local, SQLite, logs and test artifacts outside Git.

For local production-mode review run npm.cmd run build followed by npm.cmd start on a persistent Node 26 host. Set NEXT_PUBLIC_APP_URL to the exact origin. Only local Windows builds use .studio-next to avoid the stale OneDrive cache. Vercel and Linux use the default .next output.

## Vercel
Use the existing Next.js project xalveriq-beauty-makeover-studio under pranavgorani58-9867 with Node 26, repository root, npm install from the lockfile, npm run build and framework default output. Leave Output Directory unset. The postinstall hook copies the MediaPipe runtime to public/wasm. With VERCEL=1 run npm run build and node tests/hosted.mjs in a clean checkout without credentials to exercise the configuration-required state.

The public catalog, estimator and browser-side lab work without secrets. For accounts, appointments, record storage and dashboards, set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in project settings, using a dedicated empty libSQL database per environment. Supply a libsql:// or https:// endpoint with a token allowing schema initialization and reads/writes. The first connection initializes the existing SQLite-compatible tables. Do not use STUDIO_DB on Vercel. No local records migrate automatically. Protect access to this demo and use synthetic data until the security review is complete.

NEXT_PUBLIC_APP_URL is optional. If supplied it must be the exact trusted site origin for that environment. NEXT_PUBLIC_STUDIO_NAME overrides the brand. For text advice add AI_PROVIDER=openai, OPENAI_MODEL and OPENAI_API_KEY. For sandbox checkout add RAZORPAY_KEY_ID (test), RAZORPAY_KEY_SECRET and RAZORPAY_WEBHOOK_SECRET. No live payments, outbound sends or public indexing are enabled. Reserved placeholders for other providers are not required. Redeploy after changing environment variables.