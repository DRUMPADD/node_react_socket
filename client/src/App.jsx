import { socket } from "./socket";
import { useState, useEffect } from 'react'
import './App.css'
import AddTaskForm from "./components/AddTaskForm";

function App() {
  const [tasks, setTasks] = useState([]);
  const [update, setUpdate] = useState(false);
  const [taskToUpdate, setTaskToUpdate] = useState(null);

  const updateTask = (id) => {
    setUpdate(true);
    console.log(update)
    const taskToUpdate = tasks.find(task => task.id === id);
    setTaskToUpdate(taskToUpdate);
  };

  const deleteTask = (id) => {
    socket.emit("deleteTask", id);
  }

  useEffect(() => {
    socket.on("connect", () => {
      socket.on("taskList", (data) => {
        setTasks(data.tasks);
      });
    });
    return () => {
      socket.off("connect");
      socket.off("taskList");
      socket.off("deleteTask");
      socket.off("disconnect");
    };
  }, []);

  return (
    <>
      <div>
        <p>Tasks: { tasks.length ? tasks.length : 0 }</p>
        <AddTaskForm socket={socket} status={update} taskToUpdate={taskToUpdate} />
        {tasks.map((item) => (
          <div key={item.id} className="taskContainer">
            <li className="description">{item.task}</li>
            <span className="controls">
              <button className="ctrl-button updateButton" onClick={() => updateTask(item.id)}>Update</button>
              <button className="ctrl-button deleteButton" onClick={() => deleteTask(item.id)}>Delete</button>
            </span>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
