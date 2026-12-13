// Canonical metadata must never fall back to localhost on a hosted deployment.
export function siteOrigin() {
  const configured = process.env.NEXT_PUBLIC_APP_URL;
  const hostname =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const url = new URL(
    configured || (hostname ? "https://" + hostname : "http://localhost:3000"),
  );
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password
  )
    throw Error("Invalid NEXT_PUBLIC_APP_URL");
  return url.origin;
}
