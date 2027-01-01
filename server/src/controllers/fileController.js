import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import SharedFile from "../models/SharedFile.js";
import { uploadRaw, destroyRaw } from "../services/cloudinaryService.js";

// POST /api/files  (auth, multipart: file, password?, hours?, limit?)
// -> { key }  where the share link is /share/:key
export async function uploadFile(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: "Choose an allowed file" });
  }
  const hours = Number(req.body.hours || 24);
  const limit = Number(req.body.limit || 10);
  if (
    !Number.isInteger(hours) ||
    hours < 1 ||
    hours > 720 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 1000
  ) {
    return res.status(400).json({ error: "Invalid expiration or limit" });
  }

  const key = crypto.randomBytes(24).toString("hex");
  const publicId = "fileshare/" + key;
  await uploadRaw(req.file.buffer, publicId);

  try {
    await SharedFile.create({
      owner: req.uid,
      name: req.file.originalname,
      size: req.file.size,
      key,
      publicId,
      password: req.body.password
        ? await bcrypt.hash(req.body.password, 12)
        : null,
      expires: new Date(Date.now() + hours * 3600000),
      limit,
    });
  } catch (error) {
    // Metadata failed to save: remove the cloud object so nothing is orphaned.
    await destroyRaw(publicId);
    throw error;
  }
  res.json({ key });
}

// GET /api/files  (auth)  ->  caller's files, newest first
export async function listFiles(req, res) {
  const files = await SharedFile.find({ owner: req.uid })
    .select("name size key expires limit count createdAt")
    .sort("-createdAt");
  res.json(files);
}

// DELETE /api/files/:key  (auth)  ->  { ok: true }, 404 if not owned/found
export async function deleteFile(req, res) {
  const file = await SharedFile.findOne({ key: req.params.key, owner: req.uid });
  if (!file) return res.sendStatus(404);
  await destroyRaw(file.publicId);
  await file.deleteOne();
  res.json({ ok: true });
}
