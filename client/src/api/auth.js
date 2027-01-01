import { api } from "./client.js";

export function register(email, password) {
  return api("register", { method: "POST", body: { email, password } });
}

// Resolves to { token }.
export function login(email, password) {
  return api("login", { method: "POST", body: { email, password } });
}
