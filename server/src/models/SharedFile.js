import mongoose from "mongoose";

const sharedFileSchema = new mongoose.Schema(
  {
    owner: String, // user id of the uploader
    name: String, // original file name
    size: Number, // bytes
    key: { type: String, unique: true }, // random key used in /share/:key links
    publicId: String, // Cloudinary public id of the stored object
    password: String, // bcrypt hash of the optional link password (null if none)
    expires: Date,
    limit: Number, // max download requests
    count: { type: Number, default: 0 }, // download requests issued so far
  },
  { timestamps: true },
);

// Model name stays "File" so the existing MongoDB collection is reused.
export default mongoose.model("File", sharedFileSchema);
