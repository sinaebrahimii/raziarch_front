export { cn } from "cn";

// Public URL of the API, as seen by the BROWSER.
// Inlined at build time (docker-compose passes it as a build arg).
const PUBLIC_API_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

// On the server (server components / actions) we talk to the API directly over
// the Docker network instead of going out through the public address.
export const API_BASE_URL =
  typeof window === "undefined"
    ? (process.env.API_INTERNAL_URL ?? PUBLIC_API_URL)
    : PUBLIC_API_URL;
