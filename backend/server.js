const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());   

mongoose.connect('mongodb+srv://admin:Thanu123@cluster0.tt8bqqu.mongodb.net/?appName=Cluster0').then(() => console.log("MongoDB Connected")).catch(err => console.log(err));

const TaskSchema = new mongoose.Schema({
    title: String,
    done: { type: Boolean, default: false }
});

const Task = mongoose.model("Task", TaskSchema);

//Create Task
app.post("/tasks", async (req, res) => {
    const task = new Task({title: req.body.title});
    await task.save();
    res.json(task);
});

// Get Tasks
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Delete Task
app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// Update Task (mark done)
app.put("/tasks/:id", async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { done: req.body.done },
    { new: true }
  );
  res.json(task);
});




app.listen(5000, () => {
    console.log("Server is running on port 5000");
});