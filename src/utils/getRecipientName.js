/**
 * Sanitizes and normalizes a recipient name consistently for encoding and decoding.
 */
export function sanitizeRecipientName(rawName = "") {
  return String(rawName)
    // Strip HTML brackets, ASCII control characters, and Unicode bidi override chars
    // eslint-disable-next-line no-control-regex
    .replace(/[<> \u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, (ch) => (ch === " " ? " " : ""))
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 24);
}

/**
 * Extracts a recipient name from URL query parameters.
 * Supports stealthy letter-split params (p1, p2, p3, ...) mixed with noise params
 * like ?utm_source=direct&p1=A&sid=84920&p2=n&v=2.4&p3=a&ref=web&p4=s&ts=99102,
 * as well as a direct ?name=HerName fallback.
 */
export function getRecipientName(search = typeof window !== "undefined" ? window.location.search : "") {
  if (!search) return "";

  const params = new URLSearchParams(search);
  const letterParts = [];

  for (const [key, value] of params.entries()) {
    const match = /^p(\d+)$/i.exec(key);
    if (match && value) {
      letterParts.push({ index: Number(match[1]), char: value });
    }
  }

  let rawName = "";
  if (letterParts.length > 0) {
    letterParts.sort((a, b) => a.index - b.index);
    rawName = letterParts.map((part) => part.char).join("");
  } else {
    rawName = params.get("name") || "";
  }

  return sanitizeRecipientName(rawName);
}

/**
 * Splits a name into p1..pN query parameters interleaved with decoy tracking params.
 * Matches the sample format:
 *   Anas  -> ?utm_source=direct&p1=A&sid=84920&p2=n&v=2.4&p3=a&ref=web&p4=s&ts=99102
 *   Priya -> ?utm_source=direct&p1=P&sid=84920&p2=r&v=2.4&p3=i&ref=web&p4=y&p5=a&ts=99102
 */
export function buildStealthQuery(
  rawName,
  { sid = "84920", version = "2.4", ref = "web", ts = "99102", utmSource = "direct" } = {}
) {
  const cleaned = sanitizeRecipientName(rawName);
  if (!cleaned) {
    return { cleanedName: "", query: "", tokens: [] };
  }

  const chars = Array.from(cleaned);
  const tokens = [{ key: "utm_source", value: utmSource, isNameChar: false }];

  // Decoy params inserted right after p1, p2, p3 (matching ?utm_source=direct&p1=..&sid=..&p2=..&v=..&p3=..&ref=..&p4=..)
  const midNoiseAfterIndex = {
    0: { key: "sid", value: String(sid) },
    1: { key: "v", value: String(version) },
    2: { key: "ref", value: String(ref) },
  };

  chars.forEach((char, idx) => {
    tokens.push({ key: `p${idx + 1}`, value: char, isNameChar: true });
    if (midNoiseAfterIndex[idx] && idx < chars.length - 1) {
      tokens.push({ ...midNoiseAfterIndex[idx], isNameChar: false });
    }
  });

  tokens.push({ key: "ts", value: String(ts), isNameChar: false });

  const queryString = tokens
    .map(({ key, value }) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");

  return {
    cleanedName: cleaned,
    query: `?${queryString}`,
    tokens,
  };
}
