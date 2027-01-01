import jwt from "jsonwebtoken";

// Verifies the Bearer JWT and attaches the user id as req.uid.
export function auth(req, res, next) {
  try {
    req.uid = jwt.verify(
      req.headers.authorization?.split(" ")[1],
      process.env.JWT_SECRET,
    ).sub;
    next();
  } catch {
    res.status(401).json({ error: "Login required" });
  }
}
