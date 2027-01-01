import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const EMAIL_RE = /^\S+@\S+\.\S+$/;

// POST /api/register  { email, password }  ->  { ok: true }
// Duplicate email surfaces as a Mongo 11000 error -> 409 via errorHandler.
export async function register(req, res) {
  const { email, password } = req.body;
  if (
    typeof email !== "string" ||
    !EMAIL_RE.test(email) ||
    typeof password !== "string" ||
    password.length < 8
  ) {
    return res
      .status(400)
      .json({ error: "Valid email and 8-character password required" });
  }
  await User.create({
    email: email.toLowerCase(),
    password: await bcrypt.hash(password, 12),
  });
  res.json({ ok: true });
}

// POST /api/login  { email, password }  ->  { token }  (JWT, valid 1 day)
export async function login(req, res) {
  const user = await User.findOne({
    email: String(req.body.email).toLowerCase(),
  });
  if (!user || !(await bcrypt.compare(String(req.body.password), user.password))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  res.json({
    token: jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    }),
  });
}
