import { FINETIKS_MONEYBOSS_LOGO } from "./logo";

/**
 * The logo defaults to the real FINETIKS MoneyBoss lockup (inlined as base64
 * from public/brand/finetiks-moneyboss-logo.svg, see lib/email/logo.ts) so
 * the template works out of the box. Set EMAIL_LOGO_URL to override with a
 * hosted URL instead — useful once you have a CDN asset and want a smaller
 * email payload than an inlined SVG.
 */
export const EMAIL_LOGO_URL = process.env.EMAIL_LOGO_URL ?? FINETIKS_MONEYBOSS_LOGO;

/**
 * No official mascot asset yet. Email clients only render images from
 * public URLs (no bundled/local assets) — set EMAIL_MASCOT_URL once you
 * have one hosted, or leave unset (the <img> degrades to empty space, see
 * README "Brand assets").
 */
export const EMAIL_MASCOT_URL =
  process.env.EMAIL_MASCOT_URL ??
  "https://assets.finetiks.com/brand/finetiks-mascot-check.png";
