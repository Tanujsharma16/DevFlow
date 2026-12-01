
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const healthRoutes = require("./routes/gateway/health.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", healthRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to DevFlow API",
    status: "running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`DevFlow API Gateway running on port ${PORT}`);
});
