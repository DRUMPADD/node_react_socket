const express = require("express");
const app = express();
const http = require("http");

const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server, {});
const cors = require("cors");

app.use(cors());
app.use(express.urlencoded({ extended: false }));

const tasks = [];

io.on("connection", (socket) => {
    socket.emit("welcome", { message: "Welcome to my server" });
    
    socket.on("newTask", (data) => {
        const task = {
            id: tasks.length + 1,
            task: data.task
        }
        console.log(task);
        tasks.push(task);
        socket.emit("taskList", {tasks});
    })
    socket.on("updateTask", (data) => {
        const id = tasks.findIndex(item => item.id === data.id);
        if(id !== -1) {
            tasks[id].task = data.task;
            socket.emit("taskList", {tasks});
        }
    })
    socket.on("deleteTask", (id) => {
        console.log(id);
        const index = tasks.findIndex(item => item.id === id);
        if(index !== -1) {
            tasks.splice(index, 1);
        }
        socket.emit("taskList", {tasks});
    })

    socket.emit("taskList", {tasks});
});

server.listen(4000, () => {
    console.log("Server is running");
})