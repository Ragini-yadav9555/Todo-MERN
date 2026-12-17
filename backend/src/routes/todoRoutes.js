import express from "express";
import {
  addTask,
  getAllTask,
  updateTask,
  deleteTask,
  getTask,
} from "../controllers/todosControllers.js";
const router = express.Router();

router.post("/add-task", addTask);
router.get("/all-tasks", getAllTask);
router.get("/task/:id", getTask);
router.put("/update-task/:id", updateTask);
router.delete("/delete-task/:id", deleteTask);

export default router;
