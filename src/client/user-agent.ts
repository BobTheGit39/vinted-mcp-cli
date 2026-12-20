/** Default User-Agent: desktop Chrome on macOS. Override with VINTED_USER_AGENT. */
export const DEFAULT_USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

/**
 * The User-Agent sent on every request (HTTP client and browser mode).
 * `VINTED_USER_AGENT` overrides the default; blank means "use the default".
 * Control characters are rejected rather than sent, since they would corrupt the header.
 */
export function getUserAgent(env: Record<string, string | undefined> = process.env): string {
  const ua = env.VINTED_USER_AGENT?.trim();
  if (!ua) return DEFAULT_USER_AGENT;
  if (/[\u0000-\u001f\u007f]/.test(ua)) {
    throw new Error('VINTED_USER_AGENT contains control characters (e.g. a line break); use a single-line value.');
  }
  return ua;
}
