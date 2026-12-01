const validateAskRequest = (req, res, next) => {
  const { projectId, question } = req.body || {};

  if (typeof projectId !== "string" || !projectId.trim()) {
    return res.status(400).json({
      success: false,
      message: "A valid projectId is required",
    });
  }

  if (typeof question !== "string" || !question.trim()) {
    return res.status(400).json({
      success: false,
      message: "A valid question is required",
    });
  }

  if (projectId.length > 128) {
    return res.status(400).json({
      success: false,
      message: "projectId must not exceed 128 characters",
    });
  }

  if (question.length > 2000) {
    return res.status(400).json({
      success: false,
      message: "Question must not exceed 2000 characters",
    });
  }

  req.body.projectId = projectId.trim();
  req.body.question = question.trim();

  next();
};

module.exports = validateAskRequest;
