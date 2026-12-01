const { generateRagAnswer } = require("../services/rag.service");

const askAiController = async (req, res, next) => {
  try {
    const { projectId, question } = req.body;

    const result = await generateRagAnswer(projectId, question);

    return res.status(200).json({
      success: true,
      answer: result.answer,
      sources: result.sources,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  askAiController,
};
