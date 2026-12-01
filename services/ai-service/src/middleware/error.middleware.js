const errorMiddleware = (err, req, res, next) => {
  console.error("AI Service Error:", err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? "Internal AI service error" : err.message,
  });
};

module.exports = errorMiddleware;
