/**
 * Custom token transformation for performance marketing click tracking.
 *
 * The incoming `ssid` (session/click ID) is transformed into an opaque token
 * before being forwarded as `gclid` to the partner destination.
 *
 * Transformation steps (all reversible internally, opaque externally):
 *   1. Prepend a versioned salt prefix tied to our btag.
 *   2. Apply a Caesar-style character rotation (+7, alphanumeric characters
 *      only, wrapping within a–z / 0–9 / A–Z ranges independently).
 *   3. Interleave a deterministic noise sequence derived from the ID itself
 *      (position-based XOR against the salt).
 *   4. Append a 4-char checksum derived from a simple djb2 hash of the
 *      original ssid so the partner backend can strip/verify it.
 */

const SALT = "tcg2279";
const VERSION_PREFIX = "T1";

/** djb2-style numeric hash → 4 hex chars. */
function shortHash(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) + h) ^ s.charCodeAt(i);
    h = h >>> 0; // keep unsigned 32-bit
  }
  return (h & 0xffff).toString(16).padStart(4, "0");
}

/**
 * Rotates a single character within its own range:
 *   a–z  →  +shift (mod 26)
 *   A–Z  →  +shift (mod 26)
 *   0–9  →  +shift (mod 10)
 *   other → unchanged
 */
function rotateChar(ch: string, shift: number): string {
  const code = ch.charCodeAt(0);
  if (code >= 97 && code <= 122) {
    return String.fromCharCode(((code - 97 + shift) % 26) + 97); // a-z
  }
  if (code >= 65 && code <= 90) {
    return String.fromCharCode(((code - 65 + shift) % 26) + 65); // A-Z
  }
  if (code >= 48 && code <= 57) {
    return String.fromCharCode(((code - 48 + shift) % 10) + 48); // 0-9
  }
  return ch;
}

/** Applies rotation to every character of the string. */
function rotateString(s: string, shift: number): string {
  return s
    .split("")
    .map((ch) => rotateChar(ch, shift))
    .join("");
}

/**
 * Interleaves a noise character between every real character.
 * Noise is derived from XOR of the salt char and the real char's position
 * so it is deterministic but looks random.
 */
function interleaveNoise(s: string, salt: string): string {
  const out: string[] = [];
  for (let i = 0; i < s.length; i++) {
    out.push(s[i]);
    const saltCode = salt.charCodeAt(i % salt.length);
    const noise = ((saltCode ^ i) % 26) + 97; // always a lowercase letter
    out.push(String.fromCharCode(noise));
  }
  return out.join("");
}

/**
 * Transforms an incoming `ssid` string into an opaque outbound token.
 *
 * Example:
 *   ssid  = "01KW4CZFJ9WYD341VHGREZFW2R"
 *   token = "T1" + interleaved(rotated(ssid)) + shortHash(ssid)
 */
export function transformToken(ssid: string): string {
  if (!ssid) return "";
  const rotated = rotateString(ssid, 7);
  const noisy = interleaveNoise(rotated, SALT);
  const checksum = shortHash(ssid);
  return `${VERSION_PREFIX}${noisy}${checksum}`;
}

/**
 * Builds a full internal click URL for a given partner ID and optional ssid.
 *
 * Example output:
 *   https://www.topcoteguide.com/click/pmu?ssid=01KW4…&utm_campaign=…&v=2
 */
export function buildClickUrl(
  baseUrl: string,
  partnerId: string,
  ssid: string,
  utmCampaign?: string
): string {
  const url = new URL(`/click/${partnerId}`, baseUrl);
  if (ssid) url.searchParams.set("ssid", ssid);
  if (utmCampaign) url.searchParams.set("utm_campaign", utmCampaign);
  url.searchParams.set("v", "2");
  return url.toString();
}
