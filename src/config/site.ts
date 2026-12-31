/**
 * Canonical site URL and defaults for SEO (meta, Open Graph, Twitter, JSON-LD).
 * Update SITE_URL if the production domain changes.
 */
export const SITE_URL = "https://www.agentruntime.io";
export const SITE_NAME = "AgentRuntime";
export const TWITTER_HANDLE = "@agentruntime";

/** Hosted product surfaces (outside the marketing SPA) */
export const DOCS_APP_URL = "https://docs.agentruntime.io/";
export const API_REFERENCE_URL = "https://docs.agentruntime.io/reference";
export const CONSOLE_APP_URL = "https://console.agentruntime.io/";
/** Short link → WhatsApp community (Vercel redirect in vercel.json) */
export const JOIN_COMMUNITY_URL = `${SITE_URL}/join-community`;

/** Default description when a page omits a custom one */
export const DEFAULT_DESCRIPTION =
  "Connect AI agents, tools, business rules, and people in reliable, stateful workflows built for real production operations.";

/** Path to social preview image (served from site root) */
export const OG_IMAGE_PATH = "/og-image.jpg";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = "image/jpeg";
export const OG_IMAGE_ALT = "AgentRuntime — Build. Run. Govern. Agents.";
