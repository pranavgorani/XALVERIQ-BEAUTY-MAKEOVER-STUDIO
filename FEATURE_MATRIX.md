# Release matrix
The labels below apply to the named slice of each module. Passing the route smoke check means a page rendered with a heading. Individual controls have different coverage.

|Module|Status|Coverage and boundary|
|---|---|---|
|Editorial site|Implemented and tested|107 concrete URLs including 16 service pages, 10 collections, 2 demo artists and 10 sample lessons. Home, quote journey and menu exercised in Chrome|
|Portfolio|Demo mode|Search, detail pages, favourite records and five-plus-one synthetic gallery images reused across themes. Fullscreen lip comparison on a separate generated portrait. No video or consented customer uploads|
|Makeup mirror|Implemented and tested|Photo, face detection, shade and slider, camera-denied fallback. On-device rendering. Physical camera tracking, difficult lighting and multiple faces need device validation|
|Cosmetics scene|Implemented and tested|Procedural cosmetics, canvas loading and WebGL fallback. No human head, accessory library or GLB showroom|
|Outfit matching|Implemented and tested|Local dominant colour extraction and suggested palette. No provider images|
|Styling tools|Demo mode|Hairstyle, bridal concepts, shade, product and moodboard pages share a local rules editor. No segmentation, brand catalog, drag-and-drop, public links or generated previews|
|Wedding planner|Implemented but not fully tested|Saved events, four-hour collision check, printable plan and ICS. No capacity optimization or calendar sync|
|AI advice|Requires external credentials|OpenAI text requests with consent. Offline gate tested. No generative images, model evaluation or Gemini|
|Quotes|Implemented and tested|Sample service, add-ons, client and event count, travel, 25% deposit, print. Custom taxes, surcharges and discounts planned|
|Reservations|Implemented and tested|Single-person manual requests, slot conflicts, time blocking, changes and cancellation. No expiring holds, group reservations or automatic confirmation|
|User access|Implemented and tested|Local sign-in, session and owner checks. No email verification, recovery or hosted auth|
|Customer area|Demo mode|Bookings, records, planner, sample invoices from captured test orders and account deletion. No full notification center|
|Artist area|Demo mode|Assigned jobs and clients, block calendar, shared portfolio and gross receipts. No payout or private portfolio workflow|
|Admin area|Demo mode|Lead stages, approvals, stock entries, price changes, portfolio captions and image overrides, basic totals and audit records. Several views link to related tools. No full CMS, Kanban, tax settings, advanced analytics or automation editor|
|Academy|Demo mode|Free enrollment and three self-reported practice steps. No graded quizzes, lesson video, payments or credentials|
|Razorpay|Requires external credentials|Test-key order creation, checkout signature, webhook and captured amount verification. In-memory duplicate reconciliation tested separately. No refund or live processing|
|Notifications|Planned|No outbound WhatsApp, SMS or email. No scheduled jobs|
|Hosted data|Implemented but not fully tested|54-table Supabase draft only. PostgreSQL execution, storage, policy coverage, tenant tests and runtime integration pending|
|White label|Demo mode|Build-time name, catalog, pricing and domain configuration. One file per installation. Plan names in draft SQL. Subscription enforcement and billing planned|
|SEO and policies|Demo mode|Metadata, sitemap, canonical links and draft policies. Indexing blocked for the demo. No location claims, review markup or live analytics|
|Production rollout|Blocked|Hosted persistence, credential validation, policy and asset review, destination and approval required|
