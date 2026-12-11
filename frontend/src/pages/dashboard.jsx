
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Dashboard() {

    const location = useLocation();
    const navigate = useNavigate();

    const [userdata, setUserdata] = useState({});

    useEffect(() => {
        setUserdata(location.state || {});
    }, [location.state]);

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            {/* USER DETAILS */}
            <h1 className="text-3xl font-bold mb-3">
                Welcome to Dashboard!
            </h1>

            <p className="text-gray-600 mb-8">
                {userdata.email}
            </p>

            {/* NAVIGATION CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* PROJECT */}
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-bold mb-3">
                        Projects
                    </h2>

                    <p className="text-gray-500 mb-5">
                        Add and manage your projects.
                    </p>

                    <button
                        onClick={() => navigate("/project")}
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
                    >
                        Add Project
                    </button>
                </div>

                {/* TASK */}
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-bold mb-3">
                        Tasks
                    </h2>

                    <p className="text-gray-500 mb-5">
                        Add and manage your tasks.
                    </p>

                    <button
                        onClick={() => navigate("/task")}
                        className="bg-green-600 text-white px-5 py-2 rounded-lg"
                    >
                        Add Task
                    </button>
                </div>

                {/* TEAM */}
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-bold mb-3">
                        Teams
                    </h2>

                    <p className="text-gray-500 mb-5">
                        Add and manage your teams.
                    </p>

                    <button
                        onClick={() => navigate("/team")}
                        className="bg-purple-600 text-white px-5 py-2 rounded-lg"
                    >
                        Add Team
                    </button>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;
