/* eslint-env node */
import crypto from "node:crypto";

const ALLOWED_FOLDER = "pookietap_memories";

function resolveCloudinaryCredentials(env = process.env) {
  const rawUrl = String(env.CLOUDINARY_URL || "").trim();
  if (rawUrl.startsWith("cloudinary://")) {
    try {
      const parsed = new URL(rawUrl);
      const apiKey = decodeURIComponent(parsed.username || "").trim();
      const apiSecret = decodeURIComponent(parsed.password || "").trim();
      const cloudName = String(parsed.hostname || "").trim();
      if (cloudName && apiKey && apiSecret) {
        return { cloudName, apiKey, apiSecret };
      }
    } catch {
      // Fall through to individual env vars
    }
  }

  const cloudName = String(
    env.CLOUDINARY_CLOUD_NAME || env.VITE_CLOUDINARY_CLOUD_NAME || ""
  ).trim();
  const apiKey = String(env.CLOUDINARY_API_KEY || "").trim();
  const apiSecret = String(env.CLOUDINARY_API_SECRET || "").trim();

  if (!cloudName || !apiKey || !apiSecret) return null;
  return { cloudName, apiKey, apiSecret };
}

/**
 * Generates a short-lived SHA-1 Cloudinary upload signature server-side.
 * Keeps CLOUDINARY_API_SECRET / CLOUDINARY_URL strictly on the server (never bundled into client JS).
 */
export function createSignedUploadPayload(env = process.env) {
  const creds = resolveCloudinaryCredentials(env);
  if (!creds) return null;

  const { cloudName, apiKey, apiSecret } = creds;
  const timestamp = Math.floor(Date.now() / 1000);
  // Cloudinary signature requires alphabetical sorting of signed parameters + apiSecret suffix
  const paramsToSign = `folder=${ALLOWED_FOLDER}&timestamp=${timestamp}`;
  const signature = crypto
    .createHash("sha1")
    .update(`${paramsToSign}${apiSecret}`)
    .digest("hex");

  return {
    signature,
    timestamp,
    apiKey,
    cloudName,
    folder: ALLOWED_FOLDER,
  };
}

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  const payload = createSignedUploadPayload(process.env);
  if (!payload) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Cloudinary credentials not configured" }),
    };
  }

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(payload),
  };
}
