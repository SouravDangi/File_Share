import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  password: String, // bcrypt hash, never the plain password
});

export default mongoose.model("User", userSchema);
