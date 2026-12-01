const express = require("express");

const {
    createProject,
    getAllProjects,
    getProjectById,
    deleteProject
} = require("../controllers/projectController");

const router = express.Router();

router.post("/", createProject);
router.get("/", getAllProjects);
router.get("/:projectId", getProjectById);
router.delete("/:projectId", deleteProject);

module.exports = router;