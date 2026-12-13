# XALVERIQ Beauty & Makeover Studio
Where Beauty Meets Intelligence.

## Handoff
A local full-stack demonstration on feature/xalveriq-studio. Foundation 5543333 and implementation d1a3413. The final documentation commit is available through git log -1. No verified remote, GitHub push or deployed application.

Next.js App Router serves 107 checked concrete page URLs through the homepage, privacy and parameterized routes. React powers a client-side mirror, quotation review, role dashboards, collection browser and planning tools. Server handlers own authentication, persistence and price validation. See [architecture](ARCHITECTURE.md), [API contracts](API_DOCUMENTATION.md), [access controls](SECURITY.md) and [database design](DATABASE_SCHEMA.md). A separate Supabase migration drafts 54 tables. Runtime uses a local SQLite file.

MediaPipe Face Landmarker is the tested on-device model. No hosted LLM was invoked. The optional OpenAI text adapter takes an operator-supplied model. Generated editorial images are labelled demonstration assets. [Cosmetics viewer](3D_ASSET_GUIDE.md) documents original procedural models. No real studio history, credentials or live customer information supplied.

[Feature matrix](FEATURE_MATRIX.md) and [test report](TEST_REPORT.md) distinguish the tested paths, demo approximations and outstanding work. Build, typecheck, lint and regression suite passed. Local mobile Lighthouse measured 85 performance, 100 accessibility, 100 best practices and 66 SEO. Indexing is intentionally disabled.

No credentials required locally. See .env.example for optional origin, brand and storage settings, [AI configuration](AI_SETUP.md), and README.md for Razorpay test credentials. Messaging and calendar provider settings remain reserved. The next release milestone is hosted identity, tenant policy testing and persistence before any customer onboarding. See [deployment guide](DEPLOYMENT.md) for connection commands and preview gates.