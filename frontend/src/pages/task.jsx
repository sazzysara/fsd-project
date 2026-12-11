
import { useEffect, useState } from "react";
import api from "../components/api";

function Task() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");

    const [taskList, setTaskList] = useState([]);

    // GET TASKS
    const getTasks = async () => {
        try {
            const res = await api.get("/api/tasks/getTasks");
            setTaskList(res.data.tasks);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    // CREATE TASK
    const createTask = async (e) => {
        e.preventDefault();

        try {
            const data = {
                title,
                description,
                status
            };

            const res = await api.post(
                "/api/tasks/createTask",
                data
            );

            alert(res.data.message);

            setTitle("");
            setDescription("");
            setStatus("Pending");

            getTasks();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Task creation failed");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-3xl font-bold mb-6">
                My Tasks
            </h1>

            {/* CREATE TASK */}

            <form
                onSubmit={createTask}
                className="bg-white p-6 rounded-xl shadow-md max-w-xl mb-10"
            >

                <h2 className="text-xl font-semibold mb-5">
                    Add New Task
                </h2>

                <input
                    className="w-full border p-3 rounded-lg mb-4"
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    className="w-full border p-3 rounded-lg mb-4"
                    placeholder="Task Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <select
                    className="w-full border p-3 rounded-lg mb-5"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                >
                    Add Task
                </button>

            </form>

            {/* DISPLAY TASKS */}

            <h2 className="text-2xl font-bold mb-5">
                Your Tasks
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

                {taskList.map((task) => (

                    <div
                        key={task._id}
                        className="bg-white p-6 rounded-xl shadow"
                    >

                        <h3 className="text-xl font-bold mb-2">
                            {task.title}
                        </h3>

                        <p className="text-gray-600 mb-4">
                            {task.description}
                        </p>

                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                            {task.status}
                        </span>

                    </div>

                ))}

            </div>

            {taskList.length === 0 && (
                <p className="text-gray-500 mt-5">
                    No tasks added yet.
                </p>
            )}

        </div>
    );
}

export default Task;
