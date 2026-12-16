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

  return rawName
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 24);
}
