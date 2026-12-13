# XALVERIQ Beauty & Makeover Studio
Where Beauty Meets Intelligence.

An India-focused, local demonstration of bridal discovery, on-device makeup, a rotatable cosmetics collection, outfit colour matching, wedding planning, sample lessons, CRM, itemized quotations and artist calendars. All portraits are generated concepts. Use synthetic account and event details. This is a development installation with sample pricing.

## Run
Use Node 26 and npm. Run in a fully downloaded folder. Cloud-only OneDrive files can interrupt compilers.

```powershell
npm.cmd ci
Copy-Item .env.example .env.local
npm.cmd run dev
```

Skip the copy if you already have local settings. Visit http://localhost:3000 using localhost consistently. No keys are required. The install copies MediaPipe WASM assets into public/wasm. The first dynamic page initializes studio.sqlite. Set STUDIO_DB to a writable persistent path for another local installation.

## Explore
Register at /register. Check /book and /dashboard/bookings. Try /ai-studio/virtual-makeup, /ai-studio/3d-beauty and /academy. Sample staff profiles are independent of login accounts. After registering separate test users, use an operator terminal in the workspace to assign roles, then sign in again.

```powershell
node --env-file-if-exists=.env.local tests/roles.mjs admin@example.test admin
node --env-file-if-exists=.env.local tests/roles.mjs artist@example.test artist Mira
```

Visit /admin or /artist-dashboard. Never expose local role management as a public endpoint.

## Verify
```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd test
npm.cmd start
```

Tests use installed Chrome, localhost port 3219 and isolated SQLite files under ignored test-output. Stop other servers on that port first. Optional Lighthouse audit uses port 3222 after installing Lighthouse with npm.cmd install --prefix test-output/tools lighthouse. Run node tests/audit.mjs.

## Configuration and limits
Next.js 16 App Router, React 19, strict TypeScript, CSS, Three.js, MediaPipe Face Landmarker, Zod, Node SQLite and Razorpay. The inactive Ellara components are retained for reference. Read [feature status](FEATURE_MATRIX.md) and [test report](TEST_REPORT.md).

- [AI setup](AI_SETUP.md) covers optional OpenAI text advice. Local style guides use rules.
- Use only Razorpay sandbox credentials in RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET and RAZORPAY_WEBHOOK_SECRET. Configure payment.captured for /api/webhooks/razorpay in an isolated HTTPS test environment. No live mode. [API guide](API_DOCUMENTATION.md).
- WhatsApp, mail and Google Calendar credentials are reserved. No outbound workflows run. ICS export is local.
- [Database](DATABASE_SCHEMA.md) describes the separate PostgreSQL design. [Deployment](DEPLOYMENT.md) covers Git and hosting gates. Review [security](SECURITY.md) before sharing.

## Repository
[XALVERIQ-BEAUTY-MAKEOVER-STUDIO](https://github.com/pranavgorani/XALVERIQ-BEAUTY-MAKEOVER-STUDIO) ? main
