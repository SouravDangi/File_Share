// Entry point only: load env, connect the database, start listening.
// All Express setup lives in src/app.js.
import "dotenv/config";
import app from "./src/app.js";
import { connectDb } from "./src/config/db.js";

if (!process.env.JWT_SECRET || !process.env.MONGO_URI) {
  throw new Error("Configure .env (JWT_SECRET and MONGO_URI are required)");
}

await connectDb();

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`FileShare server listening on port ${port}`);
});
