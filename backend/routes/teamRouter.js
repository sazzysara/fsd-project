const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createTeam,
    getTeams
} = require("../controller/teamController");

router.post("/createTeam", createTeam);

router.get("/getTeams", getTeams);

module.exports = router;