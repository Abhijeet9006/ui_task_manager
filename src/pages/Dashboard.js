import React, { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {

    const [tasks, setTasks] = useState([]);

    const [taskData, setTaskData] = useState({
        title: "",
        description: "",
        status: ""
    });

    const fetchTasks = async () => {

        try {

            const response = await API.get("/tasks");

            setTasks(response.data);

        } catch (error) {

            console.error(error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleChange = (e) => {

        setTaskData({
            ...taskData,
            [e.target.name]: e.target.value
        });
    };

    const createTask = async (e) => {

        e.preventDefault();

        try {

            await API.post("/tasks", taskData);

            fetchTasks();

            setTaskData({
                title: "",
                description: "",
                status: ""
            });

        } catch (error) {

            console.error(error);
        }
    };

    const deleteTask = async (id) => {

        try {

            await API.delete(`/tasks/${id}`);

            fetchTasks();

        } catch (error) {

            console.error(error);
        }
    };

    return (
        <div className="container mt-5">

            <h2>Dashboard</h2>

            <form onSubmit={createTask}>

                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    className="form-control mb-2"
                    value={taskData.title}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    className="form-control mb-2"
                    value={taskData.description}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="status"
                    placeholder="Status"
                    className="form-control mb-2"
                    value={taskData.status}
                    onChange={handleChange}
                />

                <button className="btn btn-primary mb-4">
                    Add Task
                </button>

            </form>

            <table className="table table-bordered">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        tasks.map((task) => (

                            <tr key={task.id}>

                                <td>{task.id}</td>
                                <td>{task.title}</td>
                                <td>{task.description}</td>
                                <td>{task.status}</td>

                                <td>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => deleteTask(task.id)}
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default Dashboard;