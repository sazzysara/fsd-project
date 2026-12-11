
import { useEffect, useState } from "react";
import api from "../components/api";

function Team() {

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [members, setMembers] = useState("");

    const [teamList, setTeamList] = useState([]);

    // GET TEAMS
    const getTeams = async () => {
        try {
            const res = await api.get("/api/teams/getTeams");
            setTeamList(res.data.teams);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getTeams();
    }, []);

    // CREATE TEAM
    const createTeam = async (e) => {
        e.preventDefault();

        try {
            const data = {
                name,
                description,
                members: members
                    .split(",")
                    .map((member) => member.trim())
                    .filter(Boolean)
            };

            const res = await api.post(
                "/api/teams/createTeam",
                data
            );

            alert(res.data.message);

            setName("");
            setDescription("");
            setMembers("");

            getTeams();

        } catch (error) {
            console.log("Error creating team:", error);
            alert(error.response?.data?.message || "Failed to create team");
        }
    };

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            {/* HEADER */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    My Teams
                </h1>

                <p className="text-gray-500 mt-2">
                    Create and manage your teams
                </p>
            </div>

            {/* CREATE TEAM FORM */}
            <div className="bg-white p-6 rounded-xl shadow-md max-w-xl mb-10">

                <h2 className="text-xl font-semibold mb-5">
                    Create New Team
                </h2>

                <form onSubmit={createTeam}>

                    <input
                        type="text"
                        placeholder="Team Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full border p-3 rounded-lg mb-4"
                    />

                    <textarea
                        placeholder="Team Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        className="w-full border p-3 rounded-lg mb-4"
                        rows="3"
                    />

                    <input
                        type="text"
                        placeholder="Members (Sanju, John, Alex)"
                        value={members}
                        onChange={(e) => setMembers(e.target.value)}
                        className="w-full border p-3 rounded-lg mb-5"
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                    >
                        + Create Team
                    </button>

                </form>

            </div>

            {/* TEAM LIST */}
            <h2 className="text-2xl font-bold mb-5">
                Your Teams
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {teamList.map((team) => (

                    <div
                        key={team._id}
                        className="bg-white p-6 rounded-xl shadow"
                    >

                        <h3 className="text-xl font-bold mb-2">
                            {team.name}
                        </h3>

                        <p className="text-gray-600 mb-4">
                            {team.description}
                        </p>

                        <h4 className="font-semibold text-sm mb-2">
                            Team Members
                        </h4>

                        <div className="flex flex-wrap gap-2">

                            {team.members.map((member, index) => (

                                <span
                                    key={index}
                                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                                >
                                    {member}
                                </span>

                            ))}

                        </div>

                    </div>

                ))}

            </div>

            {teamList.length === 0 && (
                <p className="text-gray-500 text-center mt-8">
                    No teams created yet.
                </p>
            )}

        </div>
    );
}

export default Team;
