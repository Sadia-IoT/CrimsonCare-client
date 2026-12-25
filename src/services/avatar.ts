import { ApiRequestError, apiPost } from "@/services/api";

const ALLOWED_AVATAR_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_AVATAR_BYTES = 5 * 1024 * 1024;

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("The selected image could not be read."));
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("The selected image could not be read."));
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Validates the selected avatar, sends it to the CrimsonCare server, and lets
 * the server upload it to ImageBB so the API key never reaches the browser.
 */
export async function uploadAvatarFile(file: File): Promise<string> {
  if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
    throw new ApiRequestError("Choose a PNG, JPG, or WebP image for your avatar.", 400);
  }
  if (file.size === 0) {
    throw new ApiRequestError("The selected image is empty.", 400);
  }
  if (file.size > MAX_AVATAR_BYTES) {
    throw new ApiRequestError("Avatar images must be 5 MB or smaller.", 400);
  }
  const image = await readFileAsDataUrl(file);
  const response = await apiPost<{ url: string }>("/uploads/avatar", { image });
  return response.data.url;
}
