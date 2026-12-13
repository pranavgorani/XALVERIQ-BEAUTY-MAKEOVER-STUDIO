# Release guide
The target is [pranavgorani/XALVERIQ-BEAUTY-MAKEOVER-STUDIO](https://github.com/pranavgorani/XALVERIQ-BEAUTY-MAKEOVER-STUDIO) on branch main. Verify the origin URL and run the checks in README.md before publishing changes.

Review the diff and checks, then open a PR. Keep .env.local, SQLite, logs and test artifacts outside Git.

For local production-mode review run npm.cmd run build followed by npm.cmd start on a persistent Node 26 host. Set NEXT_PUBLIC_APP_URL to the exact origin. The build uses .studio-next to avoid stale OneDrive build cache.

Vercel preview is pending. Import the verified branch only after implementing hosted persistence and auth, or restrict a preview to the public catalog. The API returns 503 on Vercel to prevent ephemeral database writes. Configure scoped preview secrets, confirm the Node runtime, verify the database policies and test redirects, CSP, checkout and mobile rendering before promotion. Production requires explicit approval. No live payments, outbound sends or public indexing are enabled.