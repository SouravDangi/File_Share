import { api } from "./client.js";

// Resolves to the caller's files, newest first.
export function listFiles() {
  return api("files");
}

// formData: file, optional password, hours, limit. Resolves to { key }.
export function uploadFile(formData) {
  return api("files", { method: "POST", body: formData });
}

export function deleteFile(key) {
  return api("files/" + key, { method: "DELETE" });
}

// Downloads a shared file. Returns { blob, filename } — the filename is
// parsed from the Content-Disposition header the server sends.
export async function downloadSharedFile(key, password) {
  const response = await fetch("/api/download/" + key, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || "Download failed");
  }
  const blob = await response.blob();
  return { blob, filename: filenameFromDisposition(response) };
}

function filenameFromDisposition(response) {
  const disposition = response.headers.get("Content-Disposition");
  if (!disposition) return "file";
  const utf8 = disposition.match(/filename\*=UTF-8''([^;]+)/i);
  if (utf8) return decodeURIComponent(utf8[1]);
  const normal = disposition.match(/filename="([^"]+)"/i);
  return normal ? normal[1] : "file";
}
