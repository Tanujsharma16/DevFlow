const express = require("express");
const cors = require("cors");
require("dotenv").config();
const gatewayRoutes = require("./routes/gateway.routes");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", gatewayRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to DevFlow API",
    status: "running",
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`DevFlow server running on port ${PORT}`);
  });
};

startServer();