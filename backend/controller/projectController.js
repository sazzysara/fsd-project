
const Project = require("../models/project");

// CREATE PROJECT
const createProject = async (req, res) => {
    try {
        const project = await Project.create({
            name: req.body.name,
            description: req.body.description,
            technologies: req.body.technologies,
            githubLink: req.body.githubLink,
            liveLink: req.body.liveLink
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET PROJECTS
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find();

        res.status(200).json({
            success: true,
            projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createProject,
    getProjects
};
