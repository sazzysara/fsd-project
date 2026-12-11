
const Team = require("../models/team");

// CREATE TEAM
const createTeam = async (req, res) => {
    try {
        const { name, description, members } = req.body;

        const team = await Team.create({
            name,
            description,
            members
        });

        res.status(201).json({
            success: true,
            message: "Team created successfully",
            team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET TEAMS
const getTeams = async (req, res) => {
    try {
        const teams = await Team.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            teams
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createTeam,
    getTeams
};
