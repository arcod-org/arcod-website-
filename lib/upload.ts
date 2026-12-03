"use client";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { clientAuth, clientStorage } from "./firebase-client";

/**
 * Upload limits — keep Firebase Storage inside the free tier.
 * The same limits are enforced on Google's side in storage.rules.
 */
export const UPLOAD_LIMITS = { photoMB: 20, videoMB: 50, pdfMB: 25 } as const;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const VIDEO_TYPES = ["video/mp4", "video/webm"];

/** Returns a friendly error message if the file can't be uploaded, otherwise null. */
export function checkUpload(file: File): string | null {
  const mb = file.size / (1024 * 1024);
  if (file.type.startsWith("image/")) {
    if (!PHOTO_TYPES.includes(file.type)) return `“${file.name}” is not a JPG, PNG or WebP photo. (iPhone HEIC photos: set Camera → Formats → “Most Compatible”, or share the photo through WhatsApp first.)`;
    if (mb > UPLOAD_LIMITS.photoMB) return `“${file.name}” is ${mb.toFixed(0)} MB. Photos must be under ${UPLOAD_LIMITS.photoMB} MB.`;
    return null;
  }
  if (file.type.startsWith("video/")) {
    if (!VIDEO_TYPES.includes(file.type)) return `“${file.name}” must be an MP4 video.`;
    if (mb > UPLOAD_LIMITS.videoMB) return `“${file.name}” is ${mb.toFixed(0)} MB. Video files must be under ${UPLOAD_LIMITS.videoMB} MB (about 1 minute). For longer videos, upload to YouTube and add the YouTube link instead — it’s free and plays better.`;
    return null;
  }
  if (file.type === "application/pdf") {
    if (mb > UPLOAD_LIMITS.pdfMB) return `“${file.name}” is ${mb.toFixed(0)} MB. PDFs must be under ${UPLOAD_LIMITS.pdfMB} MB — use “Reduce file size” when saving, or an online PDF compressor.`;
    return null;
  }
  return `“${file.name}” is not a supported file type.`;
}

/** Shrinks large photos in the browser before upload (max 2000px, JPEG ~82%). */
async function compressImage(file: File, max = 2000): Promise<Blob> {
  if (!file.type.startsWith("image/") || file.type === "image/gif" || file.type === "image/svg+xml") return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 1.5 * 1024 * 1024) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}

/**
 * Uploads go straight from the browser to Firebase Storage, so the browser must be signed in to
 * Firebase as an admin (not just have the website's login cookie). This makes sure it is, and
 * picks up the "admin" tag if it was added after the last sign-in.
 */
async function ensureAdminUser() {
  const auth = clientAuth();
  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user) throw new Error("Your login has expired for uploads. Please click “Sign out”, then sign in again and retry.");
  let token = await user.getIdTokenResult();
  if (token.claims.admin !== true) token = await user.getIdTokenResult(true);
  if (token.claims.admin !== true) throw new Error("This account is not marked as an ARCOD admin, so it can’t upload. Ask the developer to run set-admin for this email, then sign out and sign in again.");
}

function friendlyStorageError(e: unknown): Error {
  const code = (e as { code?: string })?.code ?? "";
  if (code === "storage/unauthorized") return new Error("Firebase refused the upload. Please sign out and sign in again. If it still fails, the Storage rules need to be deployed (developer: run “firebase deploy --only storage”).");
  if (code === "storage/canceled") return new Error("Upload cancelled.");
  if (code === "storage/retry-limit-exceeded" || code === "storage/unknown") return new Error("The upload was interrupted. Check your internet connection and try again.");
  if (code === "storage/quota-exceeded") return new Error("Storage limit reached. Please contact the developer.");
  return e instanceof Error ? e : new Error("Upload failed. Please try again.");
}

export async function uploadToStorage(file: File, folder: "media" | "events" | "content" | "documents", onProgress?: (pct: number) => void) {
  const problem = checkUpload(file);
  if (problem) throw new Error(problem);
  const body = await compressImage(file);
  const isJpeg = body !== file;
  await ensureAdminUser();
  // "IMG-2025.jpg.jpeg" → "img-2025" (drop every extension, keep a short readable name)
  const safeName = file.name.toLowerCase().replace(/(\.(jpe?g|png|webp|heic|mp4|webm|pdf))+$/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "file";
  const ext = isJpeg ? "jpg" : ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "video/mp4": "mp4", "video/webm": "webm", "application/pdf": "pdf" } as Record<string, string>)[file.type] ?? "bin";
  const path = `media/${folder}/${new Date().getFullYear()}/${crypto.randomUUID().slice(0, 8)}-${safeName}.${ext}`;
  const task = uploadBytesResumable(ref(clientStorage(), path), body, {
    contentType: isJpeg ? "image/jpeg" : file.type,
    cacheControl: "public, max-age=31536000, immutable",
  });
  await new Promise<void>((resolve, reject) =>
    task.on("state_changed", (s) => onProgress?.(Math.round((s.bytesTransferred / s.totalBytes) * 100)), (e) => reject(friendlyStorageError(e)), () => resolve()),
  );
  return { url: await getDownloadURL(task.snapshot.ref), path };
}
