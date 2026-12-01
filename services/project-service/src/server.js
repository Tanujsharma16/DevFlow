require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const projectRoutes = require("./routes/projectRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/projects", projectRoutes);

const PORT = process.env.PORT || 5001;

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "DevFlow Project Service is running"
    });
});

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Project Service running on port ${PORT}`);
    });
};

startServer();