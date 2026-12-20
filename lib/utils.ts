export { cn } from "cn";

// BROWSER: in production, use same-origin relative URLs ("/api/...").
// The reverse proxy (Caddy) forwards /api/* to the backend, so the same image
// works on an IP or any domain, with or without HTTPS, with no rebuild.
// Optionally override at build time with NEXT_PUBLIC_API_BASE_URL.
// In dev (npm run dev) it falls back to the local API.
const PUBLIC_API_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:8080");

// SERVER (server components / actions): talk to the API over the Docker
// network. Read at runtime, so it is set in docker-compose.
export const API_BASE_URL =
  typeof window === "undefined"
    ? (process.env.API_INTERNAL_URL ?? PUBLIC_API_URL)
    : PUBLIC_API_URL;
