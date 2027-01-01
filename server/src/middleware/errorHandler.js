import multer from "multer";

// Central error handler. Every API error keeps the shape { error: "..." }.
// - Mongo duplicate key (e.g. email already registered) -> 409
// - Multer upload problems (e.g. file too large)        -> 400
// - Anything else                                        -> 500
export function errorHandler(err, req, res, next) {
  console.error(err.message);
  res
    .status(
      err.code === 11000 ? 409 : err instanceof multer.MulterError ? 400 : 500,
    )
    .json({
      error:
        err.code === 11000
          ? "Email already registered"
          : err instanceof multer.MulterError
            ? err.message
            : "Request failed",
    });
}
