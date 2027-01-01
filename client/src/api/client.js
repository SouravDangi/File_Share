// Small fetch wrapper for JSON API calls.
// Attaches the session token (if any) and turns { error } responses into
// thrown Errors so callers can show error.message directly.

export function getToken() {
  return sessionStorage.getItem("token") || "";
}

export async function api(path, { method = "GET", body } = {}) {
  const isForm = body instanceof FormData;
  const response = await fetch("/api/" + path, {
    method,
    headers: {
      Authorization: "Bearer " + getToken(),
      ...(isForm || body === undefined
        ? {}
        : { "Content-Type": "application/json" }),
    },
    body: isForm ? body : body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}
