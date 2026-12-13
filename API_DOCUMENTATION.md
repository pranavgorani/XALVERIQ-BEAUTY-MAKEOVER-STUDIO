# HTTP contract
Use same-origin JSON with a session cookie. Set the Origin header on mutations. Responses are private and uncached. Errors use an error string and HTTP 400, 401, 403, 404, 409, 413, 429 or 5xx. All paths below start with /api/.

|Operation|Fields and result|
|---|---|
|POST register, login, logout|email and password of 10–128 characters for sign-in and registration. Logout takes an empty object. Session lifetime one day|
|DELETE account|Owner only. Resolve active bookings first|
|GET catalog, availability?date=YYYY-MM-DD|Sample service prices in rupees or free artist/time tuples in IST|
|POST quotes|service slug, people 1–20, events 1–10, extras array, km 0–3000. Returns lines, total and deposit in paise, expiry and optional ID|
|GET quotes/{id}|Owner only|
|POST consultation|email, details, consent true. Saves a lead|
|POST bookings|Quote inputs with one person and one event, total in paise, artist, date, time, details, terms true. Returns ID or 409|
|GET bookings/{id}, customer/bookings|One or all owner bookings|
|POST bookings/{id}/reschedule, bookings/{id}/cancel|New available artist, date and time or empty object. Existing orders require operator follow-up|
|GET and POST customer/{looks,plans,courses,boards}|List or save name, note and optional progress 0–3. DELETE customer/{kind}/{id} removes an owned record|
|POST artist/blocks, DELETE artist/blocks|Assigned artist and slot or JSON string record ID|
|POST admin/{services,leads,bookings,portfolio,inventory}|Price override, lead stage, manual booking approval, collection revision or stock entry. DELETE portfolio and inventory records by JSON string ID under admin|
|POST ai/{chat,bridal-look,hairstyle,outfit-match,moodboard,wedding-plan,shade-recommendation}|Authenticated prompt and consent true. Shared OpenAI text adapter. Returns answer or unavailable response|
|POST payments/order|Authenticated booking id and full boolean. Returns test order, public key and amount. Reuses a pending order|
|POST payments/verify|Checkout payment, order and signature fields. Checks HMAC, fetches payment and reconciles a captured INR amount|
|POST webhooks/razorpay|Signed raw Razorpay payment event. Repeat captures on an already credited order cannot increment balance again|

External payment reconciliation requires sandbox testing. No WhatsApp webhook or notification delivery API is active.