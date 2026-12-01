
const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    service: "DevFlow API Gateway",
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
};

module.exports = { getHealth };
