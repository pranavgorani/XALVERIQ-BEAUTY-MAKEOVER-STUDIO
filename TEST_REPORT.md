# Verification · 13 December 2026

Windows, Node 26.15.0, Next 16.5.1 with webpack, local SQLite, Playwright controlling installed headless Chrome. Commands and reproduction instructions are in README.md.

## Final checks

|Command|Result|
|---|---|
|npm.cmd ci|Passed after the OneDrive compiler lock cleared|
|npm.cmd run lint|Passed with no reported errors or warnings on src/app and src/studio|
|npm.cmd run typecheck|Passed|
|npm.cmd run build|Passed, 6/6 generated static entries, dynamic catch-all UI and API|
|npm.cmd test|Passed on a fresh database against the production build. 107 concrete page URLs returned 200 with headings under the appropriate roles. No redirect or 404 markers on those renders|
|Git checks|Environment files, SQLite, logs and test output excluded. No common provider token patterns found in the source scan. No remote configured|

## Requested workflows

|ID|Actual evidence|
|---|---|
|1|Chrome navigated from home to services, bridal and itemized quote|
|2|Registration, logout and login via API plus browser registration|
|3|Signed-out dashboard redirected to sign-in. Customer admin mutation returned 403|
|4–5|Uploaded generated WebP detected by Face Landmarker. Canvas pixel checksum changed after colour and intensity controls|
|6|Simulated camera denial displayed fallback. Clear restored demo model|
|7|WebGL canvas rendered in Chrome. Forced context unavailability on mobile led to fallback|
|8|Outfit upload produced a dominant colour and try-on link. Aesthetic accuracy ungraded|
|9|Owner saved and removed a sample look. Second account could not delete it|
|10|Two event records persisted via API. Calendar export and browser conflict UI unverified|
|11|Bridal plus hair and 10 km produced ₹17,200 and ₹4,300 deposit. Tampered total rejected|
|12|Browser created a manual request and saw a reference. API booking also passed|
|13|Parallel requests from two users produced one 201 and one 409|
|14|No Razorpay sandbox keys. Verified offline response only|
|15|Missing signature rejected with 401 with a temporary webhook secret|
|16|Synthetic in-memory ledger applied duplicate capture once. Amount, currency, status, ID and conflicting payment checks passed. No actual webhook replay against Razorpay|
|17|API changed a slot, rejected an artist block and cancelled a request|
|18–19|Operator price change reflected in quote. Artist block prevented booking change|
|20|Account ownership checked on quotes, bookings and saved records. Organization isolation untested|
|21|API enrollment and progress steps persisted. No paid lessons|
|22|Skipped. No WhatsApp integration or credentials|
|23|Account deletion invalidated session. Photo reset tested in browser. No hosted image storage|
|24|Homepage overflow checks at 360, 390, 768, 1024, 1440 and 1920 px. Hamburger and Escape tested at 360. No physical devices or complete mobile traversal|
|25|Build and production smoke suite passed|

## Lighthouse
Two local mobile simulations of the homepage. The second run followed responsive portrait and contrast fixes. The most recent run preceded the final account menu link and payment-only changes.

|Run|Performance|Accessibility|Best practices|SEO|LCP|CLS|TBT|
|---|---|---|---|---|---|---|---|
|Initial|81|96|100|63|4.6 s|0|170 ms|
|Optimized|85|100|100|66|4.0 s|0|180 ms|

The demo intentionally disallows indexing. Performance and LCP missed the requested targets. No field INP measurement. The report is local in test-output/audit.json.

## Repairs and caveats
Reinstalled cloud-only dependencies and changed the build directory to avoid stale webpack packs. Corrected font resolution, TypeScript imports, record ID typing, client boundary serialization of SQLite rows, mobile pagination and test synchronization. Chrome logs a blocked MediaPipe telemetry request under CSP. Detection continued locally. The WebGL error appears during deliberate context denial. Node reports a module format warning when importing TypeScript in the test harness.

Supabase migration execution, live camera permission grants, external AI, signed provider capture, production hosting, tenant isolation and physical device testing remain outstanding. See FEATURE_MATRIX.md for functional limitations.