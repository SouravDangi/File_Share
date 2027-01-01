export function formatSize(bytes) {
  if (!Number.isFinite(bytes)) return "—";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export function formatDate(value) {
  return new Date(value).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

// "in 5 h", "in 3 d", "2 h ago" style relative time for expiry.
export function formatRelative(value) {
  const diffMs = new Date(value) - Date.now();
  const absMinutes = Math.round(Math.abs(diffMs) / 60000);
  const amount =
    absMinutes < 60
      ? absMinutes + " min"
      : absMinutes < 60 * 24
        ? Math.round(absMinutes / 60) + " h"
        : Math.round(absMinutes / (60 * 24)) + " d";
  return diffMs >= 0 ? "in " + amount : amount + " ago";
}

// Link status used for badges: "active" | "expired" | "limit"
export function fileStatus(file) {
  if (new Date(file.expires) <= new Date()) return "expired";
  if (file.count >= file.limit) return "limit";
  return "active";
}

export const STATUS_LABELS = {
  active: "Active",
  expired: "Expired",
  limit: "Limit reached",
};
