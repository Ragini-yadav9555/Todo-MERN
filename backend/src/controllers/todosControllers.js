import todoModel from "../models/todoModel.js";

//Controller for Add Task into Todo
async function addTask(req, res) {
  const { task, status, deadline } = req.body;

  const newTask = new todoModel({
    task,
    status,
    deadline,
  });

  const addNewTask = await newTask.save();

  return res.send({
    status: true,
    message: "Task Added Successfully...",
    data: addNewTask,
  });
}

// Controller for Get All Task From Todo
async function getAllTask(req, res) {
  const allTasks = await todoModel.find();

  return res.send({
    success: true,
    message: "All Tasks get Successfully...",
    data: allTasks,
  });
}

// Controller for Get a specific Task From the Todo
async function getTask(req, res) {
  const { id } = req.params;
  const task = await todoModel.findById(id);

  return res.send({
    success: true,
    message: "Task get Successfully...",
    data: task,
  });
}

// Controller for Update existing Task into Todo
async function updateTask(req, res) {
  const { id } = req.params;
  const { task, status, deadline } = req.body;

  const updatedTask = await todoModel.findByIdAndUpdate(id, {
    task,
    status,
    deadline,
  });

  return res.send({
    success: true,
    message: "Task Updated Successfully...",
    data: updatedTask,
  });
}

// Controller for Delete specific Task from the Todo
async function deleteTask(req, res) {
  const { id } = req.params;

  const deletedTask = await todoModel.findByIdAndDelete(id);

  return res.send({
    success: true,
    message: "Task Deleted Successfully...",
    data: deletedTask,
  });
}

export { addTask, getAllTask, getTask, updateTask, deleteTask };
