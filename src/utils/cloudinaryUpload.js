export const CLOUDINARY_CLOUD_NAME = (
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || ""
).trim();

export const CLOUDINARY_UPLOAD_PRESET = (
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || ""
).trim();

export const isUnsignedCloudinaryConfigured = Boolean(
  CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET
);

export function getCloudinaryDeliveryPrefix() {
  return CLOUDINARY_CLOUD_NAME
    ? `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/`
    : "";
}

export function isCloudinaryPhotoUrl(url) {
  const prefix = getCloudinaryDeliveryPrefix();
  return Boolean(prefix && typeof url === "string" && url.startsWith(prefix));
}

function readBlobAsDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(blob);
  });
}

/**
 * Resizes and compresses a user-selected image in the browser so uploads are fast
 * and crisp on both mobile and desktop.
 */
export async function compressImageForUpload(file, maxDim = 1280, quality = 0.86) {
  if (!file) throw new Error("No image selected");
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode image"));
      el.src = objectUrl;
    });

    const srcW = img.naturalWidth || img.width || 1;
    const srcH = img.naturalHeight || img.height || 1;
    const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
    const dstW = Math.max(1, Math.round(srcW * scale));
    const dstH = Math.max(1, Math.round(srcH * scale));

    const canvas = document.createElement("canvas");
    canvas.width = dstW;
    canvas.height = dstH;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.drawImage(img, 0, 0, dstW, dstH);

    const blob = await new Promise((resolve) =>
      canvas.toBlob((res) => resolve(res), "image/jpeg", quality)
    );
    if (!blob) throw new Error("Image compression failed");
    const previewDataUrl = await readBlobAsDataUrl(blob);
    return { blob, previewDataUrl };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

async function requestSignedUploadParams() {
  try {
    const res = await fetch("/.netlify/functions/sign-upload", {
      method: "POST",
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    if (!data?.signature || !data?.timestamp || !data?.apiKey || !data?.cloudName) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

/**
 * Uploads a compressed image Blob to Cloudinary using a server-signed signature
 * (via /.netlify/functions/sign-upload) or an optional unsigned upload preset.
 * Never embeds API Secret in client code.
 */
export async function uploadBlobToCloudinary(blob) {
  const signed = await requestSignedUploadParams();
  const cloudName = signed?.cloudName || CLOUDINARY_CLOUD_NAME;

  if (!signed && !isUnsignedCloudinaryConfigured) {
    throw new Error("Photo cloud upload is not configured");
  }

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    cloudName
  )}/image/upload`;

  const formData = new FormData();
  formData.append("file", blob, "memory.jpg");

  if (signed) {
    formData.append("api_key", signed.apiKey);
    formData.append("timestamp", String(signed.timestamp));
    formData.append("signature", signed.signature);
    formData.append("folder", signed.folder);
  } else {
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
    formData.append("folder", "pookietap_memories");
  }

  const res = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.secure_url) {
    const msg = json?.error?.message || `Upload failed (${res.status})`;
    throw new Error(msg);
  }

  const secureUrl = String(json.secure_url);
  if (!secureUrl.startsWith(`https://res.cloudinary.com/${cloudName}/`)) {
    throw new Error("Unexpected image host returned");
  }

  return secureUrl.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_960/");
}
