
const express = require("express");
const router = express.Router();

const {
    createProject,
    getProjects
} = require("../controller/projectController");

router.post("/createProject", createProject);

router.get("/getProjects", getProjects);

module.exports = router;
