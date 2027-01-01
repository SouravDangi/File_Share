import bcrypt from "bcryptjs";
import SharedFile from "../models/SharedFile.js";
import { privateDownloadUrl } from "../services/cloudinaryService.js";

// POST /api/download/:key  { password }  ->  file bytes as an attachment
// 410 when the link is missing, expired, or out of download requests.
// 403 when the link password is wrong. 502 if the cloud fetch fails.
export async function downloadFile(req, res) {
  const file = await SharedFile.findOne({ key: req.params.key });
  if (!file || file.expires <= new Date() || file.count >= file.limit) {
    return res.status(410).json({ error: "Link unavailable" });
  }
  if (
    file.password &&
    !(await bcrypt.compare(String(req.body.password || ""), file.password))
  ) {
    return res.status(403).json({ error: "Incorrect password" });
  }

  // Atomic increment: only succeeds if the link is still valid at write time,
  // so parallel requests cannot exceed the download limit.
  const updated = await SharedFile.findOneAndUpdate(
    { _id: file.id, expires: { $gt: new Date() }, count: { $lt: file.limit } },
    { $inc: { count: 1 } },
  );
  if (!updated) {
    return res.status(410).json({ error: "Link unavailable" });
  }

  const url = privateDownloadUrl(file.publicId);
  const response = await fetch(url);
  if (!response.ok) {
    return res.status(502).json({ error: "Download failed" });
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  res.attachment(file.name);
  res.send(buffer);
}
