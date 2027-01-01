import rateLimit from "express-rate-limit";

// General API limit: 100 requests per minute per IP.
export const apiLimiter = rateLimit({ windowMs: 60000, limit: 100 });

// Login attempts: 10 per minute per IP (slows password guessing).
export const loginLimiter = rateLimit({ windowMs: 60000, limit: 10 });

// Download requests: 15 per minute per IP.
export const downloadLimiter = rateLimit({ windowMs: 60000, limit: 15 });
