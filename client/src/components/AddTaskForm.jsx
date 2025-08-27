import { useState, useEffect } from 'react';

function AddTaskForm({ socket, status, taskToUpdate }) {
    const [task, setTask] = useState({
        id: null,
        task: ""
    });
    // const [update, setUpdate] = useState(status);
    const handleTaskChange = (e) => {
        console.log(status)
        setTask({ task: e.target.value, id: task.id});
    };
    const handleTask = (e) => {
        e.preventDefault();
        if(task.task.trim() !== "") {
            console.log(status && task.id)
            if(status && task.id) {
                const newTask = {
                    id: task.id,
                    task: task.task
                }
                socket.emit("updateTask", newTask);
                // setUpdate(false);
            } else {
                const description = task.task;
                socket.emit("newTask", { task: description });
            }
            setTask({
                id: null,
                task: ""
            });
        }
    }

    useEffect(() => {
        return () => {
            socket.off("newTask");
            socket.off("updateTask");
        };
    }, [socket]);

    useEffect(() => {
        if (status && taskToUpdate) {
            setTask({
                id: taskToUpdate.id,
                task: taskToUpdate.task
            });
        }
    }, [status, taskToUpdate]);

    return (
        <form onSubmit={handleTask} method={"post"}>
            <input type="text" placeholder="Add a new task" onChange={handleTaskChange} value={task.task} />
            <button type="submit">Add Task</button>
        </form>
    );

}

export default AddTaskForm;