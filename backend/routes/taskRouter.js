
const express = require("express");
const router = express.Router();

const {
    createTask,
    getTasks
} = require("../controller/taskController");

router.post("/createTask", createTask);
router.get("/getTasks", getTasks);

module.exports = router;
