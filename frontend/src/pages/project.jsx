
import { useEffect, useState } from "react";
import api from "../components/api";

function Project() {

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [technologies, setTechnologies] = useState("");
    const [githubLink, setGithubLink] = useState("");
    const [liveLink, setLiveLink] = useState("");

    const [projectList, setProjectList] = useState([]);

    // GET PROJECTS
    const getProjects = async () => {
        try {
            const res = await api.get("/api/projects/getProjects");
            setProjectList(res.data.projects);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getProjects();
    }, []);

    // CREATE PROJECT
    const createProject = async (e) => {
        e.preventDefault();

        try {
            const data = {
                name,
                description,
                technologies: technologies.split(",").map(t => t.trim()).filter(Boolean),
                githubLink,
                liveLink
            };

            const res = await api.post(
                "/api/projects/createProject",
                data
            );

            alert(res.data.message);

            setName("");
            setDescription("");
            setTechnologies("");
            setGithubLink("");
            setLiveLink("");

            getProjects();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Project creation failed");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-3xl font-bold mb-6">
                My Projects
            </h1>

            {/* CREATE PROJECT */}

            <form
                onSubmit={createProject}
                className="bg-white p-6 rounded-xl shadow-md max-w-xl mb-10"
            >

                <h2 className="text-xl font-semibold mb-5">
                    Add New Project
                </h2>

                <input
                    className="w-full border p-3 rounded-lg mb-4"
                    placeholder="Project Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <textarea
                    className="w-full border p-3 rounded-lg mb-4"
                    placeholder="Project Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <input
                    className="w-full border p-3 rounded-lg mb-4"
                    placeholder="Technologies (React, Node.js, MongoDB)"
                    value={technologies}
                    onChange={(e) => setTechnologies(e.target.value)}
                />

                <input
                    className="w-full border p-3 rounded-lg mb-4"
                    placeholder="GitHub Link"
                    value={githubLink}
                    onChange={(e) => setGithubLink(e.target.value)}
                />

                <input
                    className="w-full border p-3 rounded-lg mb-5"
                    placeholder="Live Project Link"
                    value={liveLink}
                    onChange={(e) => setLiveLink(e.target.value)}
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                >
                    Add Project
                </button>

            </form>

            {/* DISPLAY PROJECTS */}

            <h2 className="text-2xl font-bold mb-5">
                Your Projects
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

                {projectList.map((project) => (

                    <div
                        key={project._id}
                        className="bg-white p-6 rounded-xl shadow"
                    >

                        <h3 className="text-xl font-bold mb-2">
                            {project.name}
                        </h3>

                        <p className="text-gray-600 mb-4">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.technologies.map((tech, i) => (
                                <span
                                    key={i}
                                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {project.githubLink && (
                            <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-600 mr-4"
                            >
                                GitHub
                            </a>
                        )}

                        {project.liveLink && (
                            <a
                                href={project.liveLink}
                                target="_blank"
                                rel="noreferrer"
                                className="text-green-600"
                            >
                                Live Demo
                            </a>
                        )}

                    </div>

                ))}

            </div>

            {projectList.length === 0 && (
                <p className="text-gray-500 mt-5">
                    No projects added yet.
                </p>
            )}

        </div>
    );
}

export default Project;
